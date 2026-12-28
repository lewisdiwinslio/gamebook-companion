const ARMOURY = {pick:2, title:'The Royal Armoury', hint:'Take any two. If you carry weapons from Book 1, you may hand one or both in to take others.', items:[
  ['Sword', 'weapon'], ['Short Sword', 'weapon'], ['Two Meals', 'meals', 2], ['Chainmail Waistcoat', 'special', 4, '+4 Endurance'], ['Mace', 'weapon'], ['Healing Potion', 'pack', 0, 'restores 4 Endurance'], ['Quarterstaff', 'weapon'], ['Spear', 'weapon'], ['Shield', 'special', {cs:2}, '+2 Combat Skill in combat'], ['Broadsword', 'weapon']]};
const SWORDS = ['Sword', 'Short Sword', 'Broadsword'];
const shopStep = (st, extra) => fn('shop', Object.assign({items:st.items, sell:st.sell, out:st.out, q:st.q}, extra || {}));
const fnx = {
  fullHeal(c, s, h){ if(+c.end < +c.endI){ h.chg(c, 'end', +c.endI - +c.end, {why:'a full recovery'}); } return []; },
  allGold(c, s, h){ if(+c.gold > 0){ h.say(c, `All your gold is gone (${c.gold} Gold Crowns).`); c.gold = 0; } return []; },
  /* 194: the fishermen take everything (Project Aon), or only your Weapons and the Seal (Mongoose edition) */
  robbed194(c, s, h){ const r = (h.F(c).rul || {}).r194 || 'a'; if(r === 'b'){ const w = (c.wpns || []).length; c.wpns = []; c.special = (c.special || []).filter(x => x !== 'Seal of Hammerdal'); h.say(c, `The fishermen took your ${w ? 'Weapons and ' : ''}the Seal of Hammerdal.`); return []; }
    c.gold = 0; c.wpns = []; c.special = []; c.inv = []; c.meals = 0; h.F(c).noPack = 1; h.say(c, 'The fishermen took your gold, your Backpack, your Weapons and all your Special Items.'); return []; },
  /* 337: the storm took your Weapons and Backpack Items; your gold, Backpack and Special Items are saved */
  wreck337(c, s, h){ c.wpns = []; c.inv = []; c.meals = 0; h.say(c, 'Your Weapons and Backpack Items are lost in the storm.'); return []; },
  docs327(c, s, h){ const p = Math.min(6, +c.gold || 0); c.gold = (+c.gold || 0) - p; h.F(c).docs = 1; h.say(c, `You buy the papers for ${p} Gold Crown${p === 1 ? '' : 's'}.`); return []; },
  wrestle(c, s, h){ return [fight(foe('Sailor', 18, 25), {contest:true, unarmed:true, noUnarmedPenalty:true, win:305, lose:192, note:'An arm-wrestling contest: the first to 0 Endurance loses the match. Your Endurance comes back to what it was afterwards.'})]; },
  /* a shop: buy what you can afford, sell weapons for a Crown less than the board price, then go on */
  shop(c, st, h){ const W = c.wpns || [], o = [];
    for(const [n, p, kind] of st.items){ const k = kind || 'weapon'; if(+c.gold < p) continue; if(k === 'weapon' && W.length >= 2) continue; if(k === 'pack' && !h.F(c).noPack) continue;
      const got = k === 'weapon' ? weapon(n) : k === 'meal' ? meals(1) : k === 'pack' ? {t:'getPack'} : item(n);
      o.push([`Buy ${k === 'meal' ? 'a Meal of Fine Foods' : 'a ' + n} for ${p} Gold Crown${p === 1 ? '' : 's'}`, [pay(p), got, shopStep(st)]]); }
    if(st.sell) for(const w of W){ const e = st.items.find(x => x[0].toLowerCase() === w.toLowerCase() && (x[2] || 'weapon') === 'weapon'); if(e && e[1] > 1) o.push([`Sell your ${w} for ${e[1] - 1} Gold Crowns`, [drop(w), gold(e[1] - 1, 'the weaponsmith'), shopStep(st)]]); }
    o.push(['That is all', [to(st.out)]]);
    return [ch(st.q || 'What will you buy?', ...o)]; },
  /* 238: Cartwheel — bet on a number; 8 to 1 if it comes up, 5 to 1 for a neighbour (0 is next to 9); you can win 40 Crowns at most */
  cartwheel(c, st, h){ const F = h.F(c); if(F.cwWon == null){ F.cwWon = 0; F.cwTok = 1; }
    const room = 40 - F.cwWon, stakes = [1, 2, 3, 5, 10].filter(n => n <= +c.gold);
    if(room <= 0) return [note('You have won the most this table allows.'), to(186)];
    if(+c.gold <= 0 && !F.cwTok) return [to(169)];
    const o = stakes.map(n => [`Stake ${n} Gold Crown${n === 1 ? '' : 's'}`, [fn('cwBet', {stake:n})]]);
    if(F.cwTok) o.unshift(['Stake your silver token (worth 1 Crown here)', [fn('cwBet', {stake:1, tok:1})]]);
    o.push(['Collect your winnings and leave', [to(186)]]);
    return [ch(`The Cartwheel table. You have won ${F.cwWon} so far (40 at most).`, ...o)]; },
  cwBet(c, st, h){ return [ch('Which number do you bet on?', ...[0,1,2,3,4,5,6,7,8,9].map(n => [String(n), [{t:'rn', q:`The silver ball (you bet ${st.stake} on ${n})`, tbl:[0,1,2,3,4,5,6,7,8,9].map(m => [m, m, [fn('cwRes', {stake:st.stake, tok:st.tok, bet:n, got:m})]])}]]))]; },
  cwRes(c, st, h){ const F = h.F(c), d = Math.abs(st.got - st.bet), near = d === 1 || d === 9; let win = st.got === st.bet ? 8 * st.stake : near ? 5 * st.stake : 0;
    if(st.tok) F.cwTok = 0; else if(!win) c.gold = Math.max(0, +c.gold - st.stake);
    if(win){ win = Math.min(win, 40 - F.cwWon); F.cwWon += win; c.gold = Math.min(50, +c.gold + win); h.say(c, `The ball stops on ${st.got}: you win ${win} Gold Crowns.`); }
    else h.say(c, `The ball stops on ${st.got}: you lose your stake.`);
    return [fn('cartwheel')]; },
  /* 308: Portholes — 3 Crowns a throw; two picks each; beat both other players to win 6 */
  portholes(c, st, h){ if(+c.gold < 3) return [note(+c.gold > 0 ? 'You cannot cover the stake of 3 Gold Crowns.' : 'You have lost all your Gold Crowns.'), to(197)];
    return [ch('Portholes: 3 Gold Crowns a throw.', ['Throw: pick the first player\'s numbers', [fn('phPick', {who:0})]], ['Leave the game and go to your cabin', [to(197)]])]; },
  phPick(c, st, h){ const F = h.F(c), a = h.rn(), b = h.rn(); F.ph = F.ph || []; F.ph[st.who] = a + b; h.rec(['First player', 'Second player', 'You'][st.who] + ': two picks', [], 10, a + b, `${a} + ${b}`);
    h.say(c, `${['The first player', 'The second player', 'You'][st.who]} pick${st.who === 2 ? '' : 's'} ${a} and ${b}: ${a + b}.`);
    if(st.who < 2) return [ch('Portholes.', [st.who === 0 ? 'Pick the second player\'s numbers' : 'Pick your own numbers', [fn('phPick', {who:st.who + 1})]])];
    const [p1, p2, me] = F.ph; if(me > p1 && me > p2){ c.gold = Math.min(50, +c.gold + 6); h.say(c, `You beat them both and win 6 Gold Crowns (${c.gold}).`); } else { c.gold = Math.max(0, +c.gold - 3); h.say(c, `You do not beat them both and lose 3 Gold Crowns (${c.gold}).`); }
    F.ph = []; return [fn('portholes')]; }
};
const book0 = {id:'lw:2', sys:'lw', aon:'02fotw', title:'Fire on the Water', series:'Lone Wolf', start:'start', S, fn:fnx, discCount:5,
  kit:{wpns:[], special:['Seal of Hammerdal'], inv:[], meals:0, gold0:10}, armoury:ARMOURY,
  carry:{pack:'reset', note:'Your Combat Skill, Endurance, Kai Disciplines, Weapons and Special Items carry over (not Backpack Items or Meals). The King gives you the Seal of Hammerdal and Captain D\'Val a pouch of gold.'},
  rulings:[{k:'r290', q:'Section 290: you use Hunting instead of eating the food sent up. Do you still lose 3 Endurance for missing a Meal?', why:'Gorn Cove is in the Wildlands, where Hunting cannot find food; the footnote to 314 says this depends on how strictly you read the text.', a:'Yes: lose 3 Endurance (strict)', b:'No: Hunting covers it'},{k:'r194', q:'Section 194: what do the fishermen steal while you lie senseless?', why:'The Project Aon text says your gold, Backpack, Weapons and all Special Items; the Mongoose edition says only your Weapons and the Seal of Hammerdal.', a:'Everything (Project Aon text)', b:'Only your Weapons and the Seal (Mongoose edition)'}],
  startLine:'Holmgard is besieged. You set out for Durenor to fetch the Sommerswerd.',
  next:'lw3',
  /* the coach station, the gaming-house and the dice game on the Green Sceptre: the book lets you go round these for as long as you like */
  loops:['136','186','238','308'],
  test(c, t){ if(t === 'f:hunt290') return ((c.sf || {}).rul || {}).r290 === 'b'; },
  begin(c){ if((c.special || []).includes('Crystal Star Pendant')) (c.sf = c.sf || {}).pendant = 1; },
  extraWeapons(c){ return ['Sommerswerd', 'Magic Spear'].filter(w => (c.special || []).includes(w)); },
  wsAlias(c, w){ if(w === 'Sommerswerd' && SWORDS.includes(c.wsW)) return c.wsW; if(w === 'Magic Spear' && c.wsW === 'Spear') return 'Spear'; return null; },
  fightAdj(c, st, f, x, w){ const out = []; if(w === 'Sommerswerd') out.push(['Sommerswerd', 8]); if((c.special || []).includes('Shield') && w) out.push(['Shield', 2]); return out; },
  foeMul(c, st, x, w){ return x && x.undead && w === 'Sommerswerd' ? 2 : 1; },
  use:{'Healing Potion (3)':{label:'Drink the Healing Potion (+3 Endurance)', fight:false, ep:3}, 'Laumspur Potion':{label:'Drink the Laumspur potion (+5 Endurance)', fight:false, ep:5}},
  statusLines(c){ return (c.special || []).includes('Sommerswerd') ? [['Sommerswerd', '+8 Combat Skill when you fight with it; doubles undead foes\' losses']] : []; }
};
window.BOOKS.lw2 = book0;
})();
