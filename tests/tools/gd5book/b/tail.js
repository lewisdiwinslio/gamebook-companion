
const KEEP5 = ['sword', TABLET, 'torch', 'burning torch'];
const SHOP = [[GLOVES, 5], [LEVIT, 5], [WATER, 5], [SWIFT, 2, 'first'], [SWIFT, 2, 'second'], [CARPET, 5]];
const cnt = (c, x) => c.inv.filter(y => y === x).length;
const FN = {
  /* the staff's energy bolts */
  staffSet(c, st, H){ c.sf.bolts = st.n; H.say(c, `The staff holds ${st.n} energy bolts.`); },
  staffBolt(c, st, H){ c.sf.bolts = Math.max(0, H.num(c.sf.bolts) - st.n); if(c.sf.bolts <= 0 || st.n >= 2){ const i = c.inv.indexOf(STAFF); if(c.sf.bolts <= 0 && i >= 0) c.inv.splice(i, 1); } H.say(c, c.sf.bolts > 0 ? `The staff has ${c.sf.bolts} energy bolt${c.sf.bolts > 1 ? 's' : ''} left.` : 'The staff is spent.'); },
  staffAsk(c, st, H){ const b = H.num(c.sf.bolts); return [to(b >= 3 ? 100 : b === 2 ? 8 : 231)]; },
  /* 24, 191: the equipment left behind the tree, then gone */
  stash(c, st, H){ const gone = c.inv.filter(x => !KEEP5.includes(x)); c.inv = c.inv.filter(x => KEEP5.includes(x)); H.say(c, gone.length ? `You hide: ${gone.join(', ')}.` : 'You have nothing else to hide.'); },
  stashLost(c, st, H){ H.say(c, 'Your hidden equipment has vanished: you have only your sword, a torch and the stone tablet.'); },
  /* 65: Ahmed's Emporium */
  shop(c){ const L_ = SHOP.map((s, i) => [s, i]).filter(([s, i]) => !(c.sf.bought || []).includes(i));
    return [ch(`Ahmed\u2019s Emporium (you have ${+c.gold || 0} Gold Pieces).`, ...L_.map(([s, i]) => [`Buy the ${s[2] ? s[2] + ' ' : ''}${s[0]} for ${s[1]} Gold Pieces`, [fn('buy', {i})], 'gold>=' + s[1]]), ['Buy nothing more', []])]; },
  buy(c, st, H){ const s = SHOP[st.i]; c.sf.bought = (c.sf.bought || []).concat([st.i]); c.gold = H.num(c.gold) - s[1]; c.inv.push(s[0]); H.say(c, `You buy the ${s[0]} for ${s[1]} Gold Pieces (${c.gold} left).`); return [fn('shop')]; },
  /* 77: two Potions of Swiftness, or one */
  swift2(c){ if(cnt(c, SWIFT) >= 2) return [drop(SWIFT), drop(SWIFT), to(293)]; return [drop(SWIFT), to(196)]; },
  /* 127: the gambling den (the 2 Gold Pieces staked at 218) */
  gamble(){ return [roll('The ivory chips: two dice', 2, [[2, 2, 187], [3, 6, [note('You lose your stake.'), fn('again', {out:48})]], [7, 11, [gold(4, 'twice your stake'), fn('again', {out:119})]], [12, 12, [gold(10, 'the jackpot'), fn('again', {out:119})]]])]; },
  again(c, st){ return [ch('Another game?', ['Stake another two Gold Pieces', [gold(-2), fn('gamble')], 'gold>=2'], ['Leave', st.out])]; },
  /* 136: the Mirror Image's equipment */
  double(c, st, H){ const L_ = c.inv.slice(); c.inv.push(...L_); H.say(c, 'You now have two of each of your items.'); },
  loseGold(c, st, H){ H.say(c, `All ${H.num(c.gold)} of your Gold Pieces are stolen.`); c.gold = 0; },
  /* 173, 248: an item for the altar */
  offer(c){ const L_ = [ROPE, FLUTE, EYE, KEY].filter(x => c.inv.includes(x)); if(!L_.length) return; return [ch('Which item do you place on the altar?', ...L_.map(x => [x, [drop(x)]]))]; },
  offerBos(c){ return FN.offer(c); },
  /* 178, 259: the bet on your fight */
  bet(c, st, H){ c.gold = H.num(c.gold) - 20; c.sf.bet = 20; H.say(c, 'You bet twenty Gold Pieces at two to one.'); },
  betWin(c, st, H){ if(c.sf.bet){ c.gold = H.num(c.gold) + 60; H.say(c, 'Your bet pays: your twenty Gold Pieces back and forty more.'); delete c.sf.bet; } },
  /* 220: two dice against your VIGOR */
  vigTest(c, st, H){ return [to(H.num(c.sf.v220) <= H.num(c.vig) ? 150 : 95)]; },
  /* 281, 224, 252: the Mirror Warrior */
  mirrorBox(c, st, H){ c.sf.mirrorV = H.num(c.vig); H.say(c, `You write ${c.sf.mirrorV} in the VIGOR box at 224.`); },
  mirrorFight(c, st, H){ const v = H.num(c.sf.mirrorV) || H.num(c.vig); return [fight([['Mirror Warrior', v]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:136})]; }
};
const book = {id:'gd:5', sys:'gd', title:'Curse of the Pharaoh', series:'Golden Dragon', start:'1', S, fn:FN,
  startLine:'Twilight in the bazaar of Arkos, with half a stone tablet in your belt.',
  kit:['sword', TABLET, 'torch'], gold:30,
  pregens:[{name:'Lucas Starkiller', vig:29, agi:8, psi:6}, {name:'Sir Bergan the Bold', vig:31, agi:6, psi:7}, {name:'Lady Angela Centuri', vig:27, agi:8, psi:8}, {name:'Li Chun the Black Dragon', vig:28, agi:7, psi:7}],
  test(c, t){ if(t === 'swift2') return cnt(c, SWIFT) >= 2; return undefined; },
  rulings:[{k:'r190', q:'At 190, where does joining the crowd by the fire-eater lead?', why:'The book prints 214, which is the papyrus raft on the underground lake; the fire-eater is at 210.', a:'To 210, the fire-eater', b:'To 214, as printed'}],
  simPool:[CARPET, LEVIT, SWIFT, SWIFT, STAFF, ROPE, WATER, GLOVES, FLUTE, EYE, MEDAL, URN, KEY, 'complete stone tablet', 'tumbler with a die of sixes'],
  pdfPage(sec, np){ const n = PG[String(sec)] || 10; return Math.min(np || 999, n); }
};
window.BOOKS.gd5 = book;
})();
