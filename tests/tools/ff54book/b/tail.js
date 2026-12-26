const RULINGS = [
  ['Your hero', 'You choose Anvar, Braxus, Stubble or Sallazar in the first step and roll that hero’s Skill, Stamina, Luck and gold as the book says. Magic Points are fixed by hero (1, 3, 2 or 7). The scores on the setup screen before that are only a placeholder.'],
  ['Advantages and disadvantages', 'Anvar takes no damage where the book says you are surprised. Stubble adds 2 to his Attack Strength against anything with “Stone” in its name. Sallazar subtracts 2 when he Tests his Spot Skill. Armor and weapons count only for the heroes the book allows, and only your best armor and your best weapon give a bonus.'],
  ['Spells', 'Sallazar may cast any spell of the Amarillian Grimoire; other heroes cast only from a scroll they hold, and the scroll is used up. Out of a fight the guide offers Create Food, Light, Luck, Magic Screen, Steal Treasure and the Stamina Spell among your choices; in a fight it offers the Skill Spell or Fast Hands before the first round (one only), and Fireball, Thunderbolt, Death and the combat Stamina Spell in any round. Where the book asks for a spell (Open, Jump, Teleport and so on), the choice appears there.'],
  ['Spell rounds', 'A spell cast in a round is resolved as the book says: you roll for your Attack Strength and your enemy for theirs; if you are higher the spell works, if you are lower the spell is ruined and you are hit.'],
  ['Tower Chests', 'Opening a Tower Chest is always your choice. You Test your Luck (or your Skill with a lockpick, or cast Open); the trap costs 3 Stamina. Then you roll one die: odd, a Golden Talisman; even, a Silver Dagger; either adds 1 Luck.'],
  ['Plagues', 'The guide keeps track of each plague you catch. Vampiric Plague costs 2 Current and Initial Stamina each time you meet an undead monster; Undead Plague rolls two dice each time you enter a section you have not visited (11 or 12 transforms you); Bubonic Plague starts after five new sections and then costs 2 Current and Initial Stamina at each new one; Blood Plague costs 1 Current and Initial Stamina each time you meet a monster. A Plague Antidote or a healer cures one form and restores the Initial Stamina it took.'],
  ['The race to the Heartfires', 'From 297 the guide counts the seconds you take: movement as the book gives it (halved if you have drunk a Potion of Flying, unless the book says not), 80 seconds for each meal and 20 for each Potion or spell. At 500 it takes you to 219, then returns you; after 219 movement counts double, and at 800 it takes you to 21. Any Potion or spell taken on the way follows 255.'],
  ['Turning to a number you work out', 'Where the book has you work out a number (a name, the gems, the keys, the onyx staff), the guide asks you for it and turns there. A wrong number takes you where the book says a wrong guess leads.'],
  ['Money and treasure', 'Where Elranel accepts treasure as well as gold, the guide lets you hand over a valuable item for the gold value the book gives it.'],
  ['Section 373', 'The book reads “If you are unsuccessful, turn to 212. If you fail, … turn to 3”; the guide takes success to 212.']
];
const PZA = {name40:188, knight117:312, ring121:350, merchant168:127, gems216:62, bridge235:324, key337:254, name339:94, healer390:149, keys135:277, key118a:70, key118b:210, staff150:120, staff241:189, staff246:200, staff260:292};
const SP = {'Create Food':1, Jump:1, Light:1, Luck:1, Open:1, Skill:1, 'Fast Hands':2, Fireball:2, 'Magic Screen':2, Death:3, Thunderbolt:3, Teleport:4, 'Steal Treasure':5};
const HERO = {anvar:{n:'Anvar the Barbarian', sk:6, st:['1d6', 8], lk:4, mp:1, w:'Battle axe'}, braxus:{n:'Braxus the Warrior', sk:6, st:['2d6', 12], lk:3, mp:3, w:'Sword'}, stubble:{n:'Stubble the Dwarf', sk:5, st:['2d6', 12], lk:5, mp:2, w:'Battle axe', g:5}, sallazar:{n:'Sallazar the Wizard', sk:4, st:['3d6', 6], lk:3, mp:7, w:'Wooden staff'}};
const POTS = ['Potion of Stamina', 'Potion of Luck', 'Potion of Fire Resistance', 'Potion of Flying', 'Potion of Invisibility'];
const VAL = {'Gems (15 Gold Pieces’ worth)':15, 'Moonstones (worth 10 Gold Pieces)':10, 'Jewelry (worth 10 Gold Pieces)':10, 'Silk tapestry (worth 4 Gold Pieces)':4, 'Ornate pottery bowls':3};
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const rulOf2 = (c, k) => ((c.sf || {}).rul || {})[k] || 'a';
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const hero = c => { const F = F0(c); return F.hero || ['anvar', 'braxus', 'stubble', 'sallazar'].find(k => F[k]) || ''; };
const isH = (c, ...h) => h.includes(hero(c));
const mpOf = c => num(F0(c).mp);
const canCast = (c, sp) => mpOf(c) >= (SP[sp] || 1) && (isH(c, 'sallazar') || hasI(c, 'Scroll: ' + sp));
const castSteps = (c, sp, n) => { const cost = n || SP[sp] || 1, F = F0(c); F.mp = mpOf(c) - cost; const o = []; if(!isH(c, 'sallazar')) H2.drop(c, 'Scroll: ' + sp); return cost; };
/* armor: only the best one you can wear gives a bonus */
const ARM = [['Sir Davian’s plate mail', 2, c => isH(c, 'braxus') && F0(c).davian], ['Plate mail', 1, c => isH(c, 'braxus')], ['Dwarf-sized plate mail', 1, c => isH(c, 'stubble')], ['Magical chain mail', 1, c => !isH(c, 'sallazar', 'anvar')], ['Chain mail', 0, c => !isH(c, 'sallazar')]];
const ARMC = c => { const F = F0(c); if(F.noMetal) return null; for(const a of ARM) if(hasI(c, a[0]) && a[2](c)) return a; if(hasI(c, 'Magical chain mail') && isH(c, 'anvar')) return ['Magical chain mail', 0]; return null; };
const metal = c => !!ARMC(c);
/* weapons: [item, bonus, bonus vs Dragons and Zagor, magic, who] */
const WPN = c => { const r = [];
  if(hasI(c, 'Dark Knight’s two-handed sword')){ if(isH(c, 'braxus') && F0(c).dk46) r.push([1, 2, 1]); if(isH(c, 'anvar') && F0(c).dk396) r.push([0, 0, 1]); }
  if(hasI(c, 'Barbarian Axe')){ if(isH(c, 'anvar')) r.push([1, 2, 1]); if(isH(c, 'braxus')) r.push([0, 0, 1]); }
  if(hasI(c, 'Stonehammer')){ if(isH(c, 'stubble')) r.push([1, 2, 1]); if(isH(c, 'anvar', 'braxus')) r.push([0, 0, 1]); }
  if(hasI(c, 'Wand of the Hawk') && isH(c, 'sallazar')) r.push([F0(c).stairs277 ? 2 : 0, F0(c).stairs277 ? 2 : 0, 1]);
  return r; };
const magicW = c => WPN(c).some(w => w[2]) || !!F0(c).oilNow;
const bowOk = c => (hasI(c, 'Longbow and arrows') && !isH(c, 'sallazar', 'stubble')) || (hasI(c, 'Crossbow and arrows') && !isH(c, 'sallazar'));
const light = c => (hasI(c, 'Lantern') && !F0(c).lampDry) || !!F0(c).torchOn || !!F0(c).lightBall;
const potions = c => inv(c).filter(x => POTS.includes(x));
const drag = x => x && (x.dragon || /Dragon/.test(x.n));
const zag = x => x && (x.zagor || /Zagor/.test(x.n));
const METALFOES = /Great Orc|Orc Leader|Orc Bodyguard|Thulu|Animated Armor|Dark Knight|Chaos Champion|Sir Davian|Great Crown Zombie/;
const rnd2 = h => h.roll(2);
const sum2 = r => r.reduce((a, b) => a + b, 0);
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1] + num(s.add), ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, num(s.add), ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod) + num(s.add), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    F0(c)._skOver = t - num(c.sk); h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  pz(c, s, h){ const a = PZA[s.key]; return [{t:'num', q:s.q, k:'pzv', min:1, max:999, btn:'Turn to it', simAns:a || 1}, fT('pz2', s, [String(a), String(s.fail != null ? s.fail : s.back)])]; },
  pz2(c, s, h){ const F = F0(c), v = num(F.pzv), a = PZA[s.key]; const ok = v === a || (s.key === 'staff260' && v === 392 && rulOf2(c, 'r260') === 'a');
    if(ok) return [to(a)]; h.say(c, `${v} is not the right number.`); return [to(s.fail != null ? s.fail : s.back)]; },
  /* the hero */
  hero(c, s, h){ const F = F0(c), H = HERO[s.h]; F.hero = s.h; F[s.h] = 1; c.name = c.name && c.name !== 'New hero' ? c.name : H.n.split(' ')[0]; F.mp = F.mpI = H.mp; if(c.sorW) c.sorW = Object.assign({}, c.sorW, {n:H.w}); else c.sorW = {n:H.w};
    return [dz('hSk', '1d6', `${H.n}: roll one die for Skill, adding ${H.sk}`), dz('hSt', H.st[0], `Roll ${H.st[0] === '1d6' ? 'one die' : H.st[0] === '2d6' ? 'two dice' : 'three dice'} for Stamina, adding ${H.st[1]}`), dz('hLk', '1d6', `Roll one die for Luck, adding ${H.lk}`), dz('hGd', '3d6', `Roll three dice for your Gold Pieces, adding 2${H.g ? ' (and 5 more for a Dwarf)' : ''}`), fn('hero2')]; },
  hero2(c, s, h){ const F = F0(c), H = HERO[F.hero]; c.skI = c.sk = num(F.hSk) + H.sk; c.stI = c.st = num(F.hSt) + H.st[1]; c.lkI = c.lk = num(F.hLk) + H.lk; c.gold = num(F.hGd) + 2 + num(H.g); c.prov = 12; if(F.simStrong){ c.skI = c.sk = 12; c.stI = c.st = 24; c.lkI = c.lk = 12; }
    h.say(c, `${H.n}: Skill ${c.sk}, Stamina ${c.st}, Luck ${c.lk}, ${F.mp} Magic Point${F.mp > 1 ? 's' : ''}, ${c.gold} Gold Pieces.`); return []; },
  /* everyday */
  meal(c, s, h){ const F = F0(c), n = num(s.n) || 1; if(F.noFood){ h.say(c, 'Sir Davian’s ring: you need no food.'); return []; } const o = [];
    for(let i = 0; i < n; i++){ if(num(c.prov) > 0){ c.prov = num(c.prov) - 1; } else if(num(F.oat) > 0){ F.oat = num(F.oat) - 1; } else o.push(st(-2, 'no food for a meal you must eat')); }
    h.say(c, `You must eat ${n === 1 ? 'a meal' : n + ' meals'}. Provisions ${num(c.prov)}.`); return o; },
  jail51(c, s, h){ if(light(c)) return []; F0(c).jail = 1; return [note('No light in the jail: −2 to your Attack Strength in fights here.')]; },
  oat(c, s, h){ F0(c).oat = num(F0(c).oat) + num(s.n); return []; },
  mp(c, s, h){ const F = F0(c); F.mp = Math.max(0, Math.min(num(F.mpI), mpOf(c) + num(s.n))); h.say(c, `Magic Points ${F.mp}.`); return []; },
  mpBoth(c, s, h){ const F = F0(c), mn = num(s.min); F.mpI = Math.max(mn, num(F.mpI) + num(s.n)); F.mp = Math.max(mn ? Math.min(mn, mpOf(c)) : 0, Math.min(num(F.mpI), mpOf(c) + num(s.n))); h.say(c, `Magic Points ${F.mp} (Initial ${F.mpI}).`); return []; },
  skBoth(c, s, h){ c.skI = num(c.skI) + num(s.n); c.sk = Math.min(num(c.skI), num(c.sk) + num(s.n)); h.say(c, `Initial Skill ${c.skI}, Skill ${c.sk}.`); return []; },
  stBoth(c, s, h){ c.stI = num(c.stI) + num(s.n); c.st = Math.min(num(c.stI), num(c.st) + num(s.n)); h.say(c, `Initial Stamina ${c.stI}, Stamina ${c.st}.`); return num(c.stI) <= 0 || num(c.st) <= 0 ? [end('dead', 'Your life-force is gone.')] : []; },
  lkBoth(c, s, h){ c.lkI = Math.min(12, num(c.lkI) + num(s.n)); c.lk = Math.min(num(c.lkI), num(c.lk) + num(s.n)); h.say(c, `Initial Luck ${c.lkI}, Luck ${c.lk}.`); return []; },
  initDown(c, s, h){ for(const k of ['sk', 'st', 'lk']){ c[k + 'I'] = num(c[k + 'I']) - 1; c[k] = Math.min(num(c[k]), num(c[k + 'I'])); } h.say(c, `The cursed arrow: Initial Skill ${c.skI}, Stamina ${c.stI}, Luck ${c.lkI}.`); return []; },
  stFull(c, s, h){ return [st(Math.max(0, num(c.stI) - num(c.st)), 'restored to its Initial level')]; },
  skFull(c, s, h){ c.sk = Math.max(num(c.sk), num(c.skI)); h.say(c, `Skill ${c.sk}.`); return []; },
  lkFull(c, s, h){ c.lk = Math.max(num(c.lk), num(c.lkI)); h.say(c, `Luck ${c.lk}.`); return []; },
  stOver(c, s, h){ c.st = num(c.st) + num(s.n); h.say(c, `Stamina ${c.st} (it may exceed its Initial level).`); return []; },
  goldDie(c, s, h){ return [dz('gd', '1d6', `Roll one die${s.plus ? ' and add ' + s.plus : ''}: the Gold Pieces you find`), fn('goldDie2', s)]; },
  goldDie2(c, s, h){ return [gold(num(F0(c).gd) + num(s.plus))]; },
  halfGold(c, s, h){ const n = Math.ceil(num(c.gold) / 2); return n ? [gold(-n)] : []; },
  surp(c, s, h){ const F = F0(c); if(isH(c, 'anvar')){ h.say(c, 'Anvar cannot be surprised: no damage.'); return []; } if(s.r1) F.surpR1 = num(s.r1); const o = [st(-num(s.n), 'taken by surprise')]; if(s.flag) o.push(flag(s.flag)); return o; },
  spot(c, s, h){ const mod = (isH(c, 'sallazar') ? -2 : 0) + (s.stubble && isH(c, 'stubble') ? 1 : 0); return [fn('skR', {y:A(s.y), n:A(s.n), add:mod, q:`Test your Spot Skill${mod ? ` (${mod > 0 ? 'adding' : 'subtracting'} ${Math.abs(mod)})` : ''}`})]; },
  skX(c, s, h){ const a = ARMC(c); let mod = num(s.add); if(a && /chain/.test(a[0])) mod += num(s.chain); if(a && /plate/.test(a[0])) mod += num(s.plate); if(isH(c, 'stubble')) mod += num(s.stubble);
    return [fn('skR', {y:A(s.y), n:A(s.n), add:mod, q:`${s.q}${mod ? `, adding ${mod}` : ''}`})]; },
  sk63(c, s, h){ return [fn('skX', {chain:1, plate:2, add:1, q:'Hang on in the gale: Test your Skill', y:[], n:[st(-10, 'flung to the ground')]})]; },
  lk247(c, s, h){ const m = isH(c, 'sallazar') ? -2 : isH(c, 'stubble') ? 1 : isH(c, 'anvar') ? 2 : 0; return [fn('lkT', {add:m, y:[to(270)], n:[to(360)], q:`The spindle: Test your Luck${m ? ` (${m > 0 ? 'adding' : 'subtracting'} ${Math.abs(m)})` : ''}`})]; },
  pit191(c, s, h){ const a = ARMC(c), d = a && /plate/.test(a[0]) ? 4 : a ? 6 : 8, add = (isH(c, 'stubble') ? 5 : 3) - (cnt(c, 'Rope (10 metres)') >= 2 ? 1 : 0);
    return [st(-d, 'the metal spikes'), fn('skR', {add, y:[to(26)], n:[fn('skR', {add, y:[to(26)], n:[to(84)], q:`Climb out, second try: Test your Skill, adding ${add}`})], q:`Climb out of the pit: Test your Skill, adding ${add}`})]; },
  trip354(c, s, h){ const add = F0(c).thief ? -2 : 0, d = isH(c, 'stubble') ? 2 : 6; return [fn('lkT', {add, y:[], n:[st(-d, 'the volley of crossbow bolts')], q:`The Orc-gut tripwires: Test your Luck${add ? ' (subtracting 2)' : ''}`})]; },
  bolt388(c, s, h){ return [fn('skR', {y:[], n:[fn('bolt388b')], q:'Dodge the crossbow bolts: Test your Skill'})]; },
  bolt388b(c, s, h){ return [st(num(F0(c)._skOver) >= 3 ? -4 : -2, num(F0(c)._skOver) >= 3 ? 'both bolts' : 'one bolt')]; },
  gamble32(c, s, h){ const F = F0(c), add = (isH(c, 'anvar') ? 0 : 1) + (F.g32 ? 1 : 0); delete F.g32; return [dz('gm', '1d6', `Gamble: roll one die${add ? `, adding ${add}` : ''}`), fT('gamble2', {add}, ['173'])]; },
  gamble2(c, s, h){ const t = num(F0(c).gm) + num(s.add); h.say(c, `Your total is ${t}.`); return [t <= 3 ? gold(-Math.min(2, num(c.gold))) : t >= 5 ? gold(4) : note('You break even.'), to(173)]; },
  /* magic */
  cast(c, s, h){ const cost = castSteps(c, s.sp, s.n); h.say(c, `You cast ${s.sp} (${cost} Magic Point${cost > 1 ? 's' : ''}). Magic Points ${mpOf(c)}.`); return F0(c).clock ? [K('secsAct')] : []; },
  ring(c, s, h){ const F = F0(c), n = num(s.n) || 1; const o = []; for(let i = 0; i < n; i++){ if(mpOf(c) < num(F.mpI)){ F.mp = Math.min(num(F.mpI), mpOf(c) + 2); h.say(c, `A Magic Ring: Magic Points ${F.mp}.`); } else o.push(item('Magic Ring')); } return o; },
  hawk25(c, s, h){ const F = F0(c); F.mpI = 9; F.mp = 9; F.hawkUse = 1; return [K('skBoth', {n:1}), note('The Wand of the Hawk makes the weapon you touch magical, adds 2 to your Attack Strength once you have crossed the wooden stairway to the Great Tower, and once (not in a fight) restores your Magic Points or your Stamina to Initial.')]; },
  staffOn(c, s, h){ const F = F0(c); if(!F.staffOn){ F.staffOn = 1; F.mp = mpOf(c) - 1; h.say(c, `You activate the onyx staff. Magic Points ${F.mp}.`); } return []; },
  torch59(c, s, h){ return [ch('A magical torch: it works as a lantern once primed with 1 Magic Point.', ['Take it and spend 1 Magic Point to prime it', [item('Magical torch'), K('mp', {n:-1}), flag('torchOn')], 'n:mp>=1'], ['Take it unprimed', [item('Magical torch')]], ['Leave it', []])]; },
  cloak195(c, s, h){ return [ch('The Elf’s strange cloak: −1 to the Attack Strength of all your enemies (not Zagor or a Dragon) if you wear no metal armor. It must be primed with 1 Magic Point.', ['Take it and spend 1 Magic Point', [item('Strange cloak'), K('mp', {n:-1}), flag('cloakOn')], 'n:mp>=1'], ['Take it unprimed', [item('Strange cloak')]], ['Leave it', []])]; },
  ring29(c, s, h){ const o = [ch('The knight’s magic ring: primed with 1 Magic Point, you need no food or water in the castle.', ['Take it and spend 1 Magic Point', [item('Sir Davian’s ring'), K('mp', {n:-1}), flag('noFood')], 'n:mp>=1'], ['Take it unprimed', [item('Sir Davian’s ring')]])];
    if(isH(c, 'braxus')) o.push(ch('Sir Davian’s magical plate mail: +2 to your Attack Strength if you spend 1 Magic Point.', ['Spend 1 Magic Point and wear it', [item('Sir Davian’s plate mail'), K('mp', {n:-1}), flag('davian')], 'n:mp>=1'], ['Leave it', []])); return o; },
  plate178(c, s, h){ return [ch('Sir Davian gives you his magical plate mail (+2 to your Attack Strength once primed with 1 Magic Point).', ['Spend 1 Magic Point and wear it', [item('Sir Davian’s plate mail'), K('mp', {n:-1}), flag('davian')], 'n:mp>=1'], ['Take it unprimed', [item('Sir Davian’s plate mail')]]), lk(1, 'the armor')]; },
  armor(c, s, h){ return [item(s.n), note(s.k === 'chain' ? 'Chain mail: no bonus to your Attack Strength, but it may protect you from some hazards.' : s.k === 'mchain' ? 'Magical chain mail: +1 to your Attack Strength (not for Sallazar; Anvar gains no bonus from chain mail).' : 'Dwarf-sized plate mail: only Stubble can wear it, +1 to his Attack Strength.'), ...(s.k === 'mchain' && !isH(c, 'sallazar') ? [lk(1, 'this valuable find')] : [])]; },
  weapon(c, s, h){ const F = F0(c); if(s.w === 'dk2h'){ F.dk46 = 1; return [item(s.n), note('+1 to your Attack Strength, +2 against any Dragon or Zagor.')]; } if(s.w === 'dk2hA'){ F.dk396 = 1; return [item(s.n), note('Only Anvar can use it: it counts as a magic weapon.')]; } return [item(s.n)]; },
  axe393(c, s, h){ if(isH(c, 'anvar')) return [item('Barbarian Axe'), note('+1 to your Attack Strength, +2 against Zagor and any Dragon. It is a magic weapon.'), lk(1, 'this find')]; if(isH(c, 'braxus')) return [item('Barbarian Axe'), note('No bonus for you, but it counts as a magic weapon.')]; return []; },
  hammer353(c, s, h){ if(isH(c, 'sallazar')) return []; if(isH(c, 'stubble')) return [item('Stonehammer'), note('+1 to your Attack Strength, +2 against Zagor and any Dragon. It is a magic weapon.'), lk(1, 'recovering the Stonehammer')]; return [item('Stonehammer'), note('No bonus for you, but it counts as a magic weapon.')]; },
  orb142(c, s, h){ F0(c).orb = 3; return [note('The Orb of the Templar: up to 3 extra Skill points in all, each lasting one fight (it may exceed your Initial Skill).')]; },
  neck(c, s, h){ if(s.k === 'lucky') return [item('Lucky Neckerchief'), K('lkBoth', {n:1})]; if(s.k === 'invis'){ F0(c).neckInv = 2; return [item('Neckerchief of Invisibility'), note('Twice, for one fight each: −2 to the Attack Strength of all enemies (not Zagor or a Dragon).')]; } return [item('Neckerchief of Wizardry'), lk(1, 'the neckerchief'), note('Once, out of a fight, it raises your Magic Points to Initial.')]; },
  lantern251(c, s, h){ if(hasI(c, 'Lantern') && !F0(c).lampDry) return []; return [ch('There is a lantern here.', ['Take it', [drop('Lantern'), item('Lantern'), unflag('lampDry')]], ['Leave it', []])]; },
  fill47(c, s, h){ const n = cnt(c, 'Empty glass bottle'); if(!n) return []; return [ch(`Fill your ${n} empty glass bottle${n > 1 ? 's' : ''} at the fountain? Each restores 4 Stamina (not in a fight) until you cross a stairway.`, ['Fill them', [...Array(n)].map(() => [drop('Empty glass bottle'), item('Fountain water')]).flat()], ['Leave them empty', []])]; },
  thief160(c, s, h){ F0(c).thief = 1; F0(c).thiefN = 0; return [note('The thief opens locks and bypasses door traps, and may add 2 to your Attack Strength in three fights of your choosing (not against a Dragon, not in the Throne Room above or across a wooden stairway).')]; },
  hog374(c, s, h){ return [dz('hg', '1d6', 'Roll one die and add 1: the fights the Ironhog will help in'), fn('hog2')]; },
  hog2(c, s, h){ F0(c).hogN = num(F0(c).hg) + 1; h.say(c, `The Ironhog helps in ${F0(c).hogN} fights against armored foes.`); return []; },
  eatMetal(c, s, h){ const L = ['Chain mail', 'Magical chain mail', 'Plate mail', 'Dwarf-sized plate mail', 'Sir Davian’s plate mail'].filter(x => hasI(c, x)); if(!L.length){ h.say(c, 'You wear no metal armor.'); return []; } return L.map(x => drop(x)).concat([note('Your metal armor is ruined.')]); },
  curse153(c, s, h){ F0(c).curse153 = 1; return [note('Cursed: −1 to your Attack Strength against Zagor.')]; },
  drain248(c, s, h){ return [dz('dr', '1d6', 'The Spectre’s touch: roll one die (anything but 6 drains 1 Skill)'), fn('drain2')]; },
  drain2(c, s, h){ return num(F0(c).dr) === 6 ? [] : [K('skBoth', {n:-1})]; },
  /* chests and treasure */
  chest(c, s, h){ const o = [['Test your Luck to open it', [fn('lkT', {y:[fn('chest2', s)], n:[st(-3, 'the scything blade'), fn('chest2', {})], q:'Open the Tower Chest: Test your Luck'})]]];
    if(hasI(c, 'Lockpick')) o.unshift(['Use your lockpick: Test your Skill', [fn('skR', {y:[fn('chest2', s)], n:[st(-3, 'the scything blade'), fn('chest2', {})], q:'Open the Tower Chest with the lockpick: Test your Skill'})]]);
    if(canCast(c, 'Open')) o.unshift(['Cast an Open spell (1 Magic Point)', [K('cast', {sp:'Open'}), fn('chest2', s)]]);
    o.push(['Leave it closed', []]); return [ch('A Tower Chest.', ...o)]; },
  chest2(c, s, h){ return [dz('tc', '1d6', 'The Tower Chest: roll one die (odd, a Golden Talisman; even, a Silver Dagger)'), fn('chest3', s)]; },
  chest3(c, s, h){ const F = F0(c), odd = num(F.tc) % 2 === 1; if(odd) F.tal = num(F.tal) + 1; else F.dag = num(F.dag) + 1; h.say(c, odd ? `A Golden Talisman (${F.tal}).` : `A Silver Dagger (${F.dag}).`); return [lk(1, odd ? 'the Golden Talisman' : 'the Silver Dagger'), ...(s.bonus ? [lk(1, 'no trap triggered')] : [])]; },
  dagger(c, s, h){ const F = F0(c); F.dag = num(F.dag) + num(s.n); h.say(c, `Silver Daggers: ${F.dag}.`); return s.noLuck ? [] : [lk(1, 'this find')]; },
  wheel262(c, s, h){ const F = F0(c), mx = F.w263 ? 3 : 2, n = num(F.wheelN); if(n >= mx) return [to(121)]; const L = [['Gold', 106], ['Gems', 181], ['Wooden chest', 291], ['Potion bottle', 328], ['Glowing arrow', 243], ['Handful of dust', 213]].filter(x => !F['wh' + x[1]]);
    return [ch(`Grab an image from the wheel (${mx - n} left).`, ...L.map(([l, t]) => [l, [flag('wh' + t), flag('wheelN', n + 1), to(t)]]))]; },
  keysChk(c, s, h){ if(F0(c).keysA && F0(c).keysB) F0(c).keysBoth = 1; return []; },
  keys118(c, s, h){ if(!F0(c).jailKeys) return [note('You have no jailer’s keys.'), to(51)]; return [ch('Two iron-shod darkwood doors.', ['Open the first door', [K('pz', {key:'key118a', q:'The number of keys on your jailer’s keyring', fail:51})]], ['Open the second door', [K('pz', {key:'key118b', q:'The number of keys multiplied by three', fail:51})]], ['Search elsewhere', [to(51)]])]; },
  glyph89(c, s, h){ const k = isH(c, 'sallazar') ? Math.floor(mpOf(c)) : Math.min(mpOf(c), cnt(c, 'Scroll: Open')); const o = [];
    const sets = [['the web', ['w']], ['the circle', ['c']], ['the triangle', ['t']], ['the web and the circle', ['w', 'c']], ['the triangle and the circle', ['t', 'c']], ['the triangle and the web', ['t', 'w']], ['all three parts', ['w', 'c', 't']]];
    for(const [l, e] of sets) if(e.length <= k) o.push([`Remove ${l} (${e.length} Open spell${e.length > 1 ? 's' : ''})`, [...e.map(() => K('cast', {sp:'Open'})), flag('gl', e.join(''))]]);
    return [ch('Which elements of the glyph will you remove? One Open spell removes one.', ...o)]; },
  glyph182(c, s, h){ const g = String(F0(c).gl || ''); const has = x => g.includes(x);
    if(has('w') && !has('t')) return [st(-6, 'the orange fire'), to(229)]; if(has('c') && !has('w') && !has('t')) return [to(253)]; if(has('t') && !has('w')) return [to(397)]; return [to(229)]; },
  /* plagues */
  plague(c, s, h){ const F = F0(c); F.pl = F.pl || {}; if(!F.pl[s.k]){ F.pl[s.k] = {loss:0, n:0}; h.say(c, {vamp:'You have Vampiric Plague.', undead:'You have Undead Plague.', bubonic:'You have Bubonic Plague.', blood:'You have Blood Plague.'}[s.k]); } return []; },
  plLose(c, k, n, h){ const F = F0(c), p = F.pl && F.pl[k]; if(!p) return []; p.loss += n; c.stI = num(c.stI) - n; c.st = Math.min(num(c.st) - n, num(c.stI)); h.say(c, `The plague: −${n} Initial and Current Stamina (Initial ${c.stI}).`); return num(c.stI) <= 0 || num(c.st) <= 0 ? [end('dead', 'You die from the plague.')] : []; },
  cure1(c, s, h){ const F = F0(c), ks = Object.keys(F.pl || {}); if(!ks.length) return []; if(ks.length === 1) return [fn('cureK', {k:ks[0]})]; return [ch('Which plague will you have cured?', ...ks.map(k => [k[0].toUpperCase() + k.slice(1) + ' Plague', [fn('cureK', {k})]]))]; },
  cureK(c, s, h){ const F = F0(c), p = F.pl && F.pl[s.k]; if(!p) return []; c.stI = num(c.stI) + p.loss; delete F.pl[s.k]; h.say(c, `Cured. Initial Stamina ${c.stI}.`); return []; },
  cureAll(c, s, h){ const F = F0(c); for(const k of Object.keys(F.pl || {})) fnx.cureK(c, {k}, h); return []; },
  secIn(c, s, h){ const F = F0(c), nw = !F['v' + s.n]; if(!F.pl || !nw || s.n === 'start') return []; const o = [];
    if(F.pl.undead) o.push(dz('ud', '2d6', 'Undead Plague: roll two dice (11 or 12 transforms you)'), fn('secUd'));
    if(F.pl.bubonic){ F.pl.bubonic.n++; if(F.pl.bubonic.n > 5) o.push(...fnx.plLose(c, 'bubonic', 2, h)); }
    return o; },
  secUd(c, s, h){ return num(F0(c).ud) >= 11 ? [end('dead', 'The Undead Plague transforms you into one of the Undead.')] : []; },
  /* the timed race */
  clock297(c, s, h){ const F = F0(c); F.clock = 1; F.secs = hasI(c, 'Gold Zagors (50)') ? 100 : 0; h.say(c, `The seconds you have taken: ${F.secs}.`); return []; },
  secs(c, s, h){ const F = F0(c); let n = num(s.n); if(s.d){ return [dz('sc', s.d, `Roll ${s.d === '2d6' ? 'two dice' : 'one die'}${s.x ? ' and multiply by ' + s.x : ''}: the seconds you take`), fn('secsD', s)]; }
    if(s.ring && hasI(c, 'Ring of Truesight')) n = num(s.ring); else if(F.flying && !s.noFly && s.fly !== 0) n = Math.ceil(n / 2); return [fn('secsAdd', {n})]; },
  secsD(c, s, h){ return [fn('secsAdd', {n:num(F0(c).sc) * (num(s.x) || 1)})]; },
  secsAdd(c, s, h){ const F = F0(c); let n = num(s.n); if(F.secs2) n *= 2; F.secs = num(F.secs) + n; h.say(c, `+${n} seconds: ${F.secs} in all.`);
    if(F.clock && F.secs2 && F.secs >= 800) return [to(21)]; if(F.clock && !F.done219 && F.secs >= 500){ F.done219 = 1; return [callTo(219)]; } return []; },
  secsAct(c, s, h){ return [fn('secsAdd', {n:20})]; },
  dash8(c, s, h){ const o = []; for(let n = 0; n <= Math.min(5, num(c.lk)); n++) o.push([n ? `Spend ${n} Luck point${n > 1 ? 's' : ''}` : 'Spend no Luck', [lk(-n, 'Luck spent to run faster'), flag('dashLk', n), to(222)]]); return [ch('How many Luck points will you spend on the stone bridge (up to 5)?', ...o)]; },
  secs222(c, s, h){ const F = F0(c), base = F.flying ? 60 : 120, n = Math.max(10, base - 15 * num(F.dashLk)); return [fn('secsAdd', {n})]; },
  /* the Elf, shops and trades */
  info22(c, s, h){ const F = F0(c), free = F.elBribe && !F.elFree, o = [];
    for(const [l, t] of [['Magical weapons in Castle Argent', 81], ['Tower Chests and where to find them', 108], ['Healing (or Plague Antidote)', 176], ['General information about this level', 392], ['How to get into the Great Tower', 351]]){
      if(free) o.push([`${l} (free)`, [flag('elFree'), to(t)]]); else if(num(c.gold) >= 2) o.push([`${l} (2 Gold Pieces)`, [gold(-2), to(t)]]); }
    for(const it of Object.keys(VAL)) if(hasI(c, it) && num(c.gold) < 2) o.push([`Hand over ${it} for its value in gold`, [drop(it), gold(VAL[it]), fn('info22')]]);
    o.push(['Consider the items he has for sale', [to(66)]], ['Complete your dealings with Elranel', [to(239)]], ['Attack him for his treasures', [to(157)]]); return [ch(`Elranel’s information. Gold ${num(c.gold)}.`, ...o)]; },
  shopGen(c, s, h){ const o = []; const rude = F0(c).rude && s.rude;
    for(const [n, p0, its, mx] of s.L){ const p = p0 + (rude && p0 >= 4 ? 1 : 0); if(num(c.gold) >= p && (mx == null || cnt(c, its[0]) < mx)) o.push([`${n} (${p} Gold Piece${p > 1 ? 's' : ''})`, [gold(-p), flag('spent' + s.self, num(F0(c)['spent' + s.self]) + p), ...its.map(x => item(x)), ...(s.after ? [fn(s.after)] : []), fn(s.self)]]); }
    if(s.sell) for(const [n, p0, its] of s.L) if(p0 > 1 && hasI(c, its[0])) o.push([`Sell your ${its[0]} (${p0 - 1} Gold Piece${p0 - 1 > 1 ? 's' : ''})`, [drop(its[0]), gold(p0 - 1), fn(s.self)]]);
    if(s.val) for(const it of Object.keys(VAL)) if(hasI(c, it)) o.push([`Trade ${it} for its value in gold`, [drop(it), gold(VAL[it]), fn(s.self)]]);
    o.push(['Finish shopping', []]); return [ch(`${s.q} Gold ${num(c.gold)}.`, ...o)]; },
  shop56(c, s, h){ return [fn('shopGen', {self:'shop56', q:'The markets of Sanctuary.', L:[['Chain mail armor', 7, ['Chain mail'], 1], ['Longbow and arrows', 4, ['Longbow and arrows'], 1], ['Crossbow and arrows', 4, ['Crossbow and arrows'], 1], ['Potion of Stamina', 7, ['Potion of Stamina']], ['Magic Ring', 5, ['Magic Ring']], ['Vial of Plague Antidote', 6, ['Plague Antidote']], ['Empty glass bottle', 1, ['Empty glass bottle']], ['Rope (10 metres)', 1, ['Rope (10 metres)']], ['Flask of herbal liqueur', 3, ['Herbal Liqueur']], ['Potion of Fire Resistance', 5, ['Potion of Fire Resistance']]]})]; },
  shop66(c, s, h){ return [fn('shopGen', {self:'shop66', val:1, q:'Elranel’s wares.', L:[['Potion of Stamina', 8, ['Potion of Stamina']], ['Potion of Luck', 5, ['Potion of Luck']], ['Vial of Orcbane', 5, ['Orcbane']], ['Scroll of the spell Fast Hands', 4, ['Scroll: Fast Hands']], ['Scroll of the spell Fireball', 7, ['Scroll: Fireball']], ['Magic Ring', 5, ['Magic Ring']]]})]; },
  shop194(c, s, h){ return [fn('shopGen', {self:'shop194', rude:1, sell:1, after:'haag8', q:'The merchant’s goods.', L:[['Provisions (a meal)', 1, []], ['Lantern oil (a flask)', 1, ['Lantern oil']], ['Rope (10 metres)', 1, ['Rope (10 metres)']], ['Longbow and arrows', 5, ['Longbow and arrows'], 1], ['Plate mail armor', 12, ['Plate mail'], 1], ['Magic Ring', 6, ['Magic Ring']], ['Potion of Luck', 5, ['Potion of Luck']], ['Vial of Plague Antidote', 6, ['Plague Antidote']], ['Vial of Anti-venom', 3, ['Anti-venom']]]}), fn('prov194')]; },
  prov194(c, s, h){ return []; },
  haag8(c, s, h){ const F = F0(c); if(F.haag && !F.haagKey && num(F.spentshop194) >= 8){ F.haagKey = 1; return [item('Green crystal key'), note('He gives you a small green crystal pendant shaped like a key.')]; } return []; },
  shop16(c, s, h){ const F = F0(c), o = [], disc = num(F.disc16);
    const L = [['Magic Arrow', 1, 'Magic Arrow', 4], ['Vial of grave dust', 8, 'Vial of grave dust', 1], ['Genie bottle', 10, 'Genie bottle', 1]];
    for(const [n, p0, it, mx] of L){ const p = Math.max(0, p0 - disc); if(num(c.gold) >= p && cnt(c, it) < mx) o.push([`${n} (${p} Gold Piece${p === 1 ? '' : 's'}${disc ? ', with your discount' : ''})`, [gold(-p), item(it), unflag('disc16'), fn('shop16')]]); }
    if(mpOf(c) >= 1) o.push([`Spend a Magic Point recharging his artefacts (1 Gold Piece off one item; ${disc} so far)`, [K('mp', {n:-1}), flag('disc16', disc + 1), fn('shop16')]]);
    o.push(['Finish', []]); return [ch(`The merchant’s magical items. Gold ${num(c.gold)}.`, ...o)]; },
  hag109(c, s, h){ const P = potions(c); if(!P.length) return []; const o = [];
    for(const p of [...new Set(P)]) for(const [l, it] of [['a Magic Ring', 'Magic Ring'], ['a vial of Plague Antidote', 'Plague Antidote'], ['a scroll of Magic Screen', 'Scroll: Magic Screen']]) o.push([`Give your ${p} for ${l}`, [drop(p), item(it), flag('hagTraded'), fn('hag109')]]);
    o.push(['Trade no more', []]); return [ch('The hag trades one item for each Potion.', ...o)]; },
  givePot(c, s, h){ const P = [...new Set(potions(c))]; return [ch('Which Potion will you give?', ...P.map(p => [p, [drop(p)]]))]; },
  bribe371(c, s, h){ const F = F0(c), o = []; if(hasI(c, 'Magic Ring')) o.push(['A Magic Ring', [drop('Magic Ring')]]); if(num(F.tal)) o.push(['A Golden Talisman', [flag('tal', num(F.tal) - 1)]]); if(num(F.dag)) o.push(['A Silver Dagger', [flag('dag', num(F.dag) - 1)]]);
    for(const p of [...new Set(potions(c))]) o.push([p, [drop(p)]]); return [ch('What will you give?', ...o)]; },
  elf315(c, s, h){ return [ch('Will you bribe the Elf with 4 Gold Pieces?', ['Bribe him', [gold(-4), flag('elBribe'), fn('elf315b', {b:1})], 'gold>=4'], ['Do not', [fn('elf315b', {b:0})]])]; },
  elf315b(c, s, h){ const m = (isH(c, 'stubble') ? 2 : 0) - (F0(c).thief ? 1 : 0) - (s.b ? 3 : 0); return [dz('e315', '2d6', `Will the Elf talk? Roll two dice${m ? ` (${m > 0 ? '+' : ''}${m})` : ''}`), fT('elf315c', {m}, ['239', '9'])]; },
  elf315c(c, s, h){ const t = num(F0(c).e315) + num(s.m); h.say(c, `Total ${t}.`); return [to(t >= 8 ? 239 : 9)]; },
  grab137(c, s, h){ return [dz('g1', '2d6', 'Your Attack Strength against the Grabber: roll two dice'), dz('g2', '2d6', 'The Grabber’s Attack Strength (Skill 9): roll two dice'), fn('grab2')]; },
  grab2(c, s, h){ const F = F0(c), you = num(F.g1) + num(c.sk), it = num(F.g2) + 9; h.say(c, `You ${you}, the Grabber ${it}.`); if(you > it){ h.say(c, 'You despatch the Grabber with a single blow.'); return []; }
    if(hasI(c, 'Magic Ring')) return [drop('Magic Ring'), note('It steals a Magic Ring.')]; const P = [...new Set(potions(c))], S = [...new Set(inv(c).filter(x => /^Scroll: /.test(x)))];
    if(P.length) return P.length === 1 ? [drop(P[0]), note(`It steals your ${P[0]}.`)] : [ch('It steals a Potion: which do you lose?', ...P.map(p => [p, [drop(p)]]))];
    if(S.length) return S.length === 1 ? [drop(S[0]), note(`It steals your ${S[0]}.`)] : [ch('It steals a scroll: which do you lose?', ...S.map(p => [p, [drop(p)]]))];
    F.grabCurse = 3; return [note('It curses you: −1 to your Attack Strength for your next three fights.')]; },
  trans294(c, s, h){ const o = []; if(num(c.lkI) > 1){ o.push(['Sacrifice 1 Luck (Current and Initial) for 1 Skill (Current and Initial)', [K('lkBoth', {n:-1}), K('skBoth', {n:1}), fn('trans294')]]); o.push(['Sacrifice 1 Luck (Current and Initial) for 2 Stamina (Current and Initial)', [K('lkBoth', {n:-1}), K('stBoth', {n:2}), fn('trans294')]]); }
    o.push(['Make no (more) changes', []]); return [ch('The chamber of inner strengths.', ...o)]; },
  /* free actions before a fight */
  free(c, s, h){ const F = F0(c), left = num(s.n) - num(F._fa); if(left <= 0){ delete F._fa; return []; } const o = [], nx = [flag('_fa', num(F._fa) + 1), fn('free', s)];
    if(!s.noAtk){ o.push(['Strike a free blow with your weapon (2 Stamina)', [fn('preHit', {n:2, k:s.foe}), ...nx]]); if(bowOk(c)) o.push(['Shoot an arrow (2 Stamina)', [fn('preHit', {n:2, k:s.foe}), ...nx]]);
      if(canCast(c, 'Fireball')) o.push(['Cast a Fireball (2 Magic Points, 5 Stamina)', [K('cast', {sp:'Fireball'}), fn('preHit', {n:5, k:s.foe}), ...nx]]);
      if(canCast(c, 'Thunderbolt')) o.push(['Cast a Thunderbolt (3 Magic Points, 7 Stamina)', [K('cast', {sp:'Thunderbolt'}), fn('preHit', {n:7, k:s.foe}), ...nx]]); }
    if(!s.noMeal && num(c.prov) > 0) o.push(['Eat a meal (+4 Stamina)', [{t:'prov', n:-1}, st(4, 'a meal'), ...nx]]);
    for(const a of fnx.consum(c)) o.push([a[0], [...a[1], ...nx]]);
    for(const sp of ['Skill', 'Fast Hands']) if(canCast(c, sp) && !F.preSp) o.push([`Cast ${sp === 'Skill' ? 'the Skill Spell' : 'Fast Hands'} for the coming fight (${SP[sp]} Magic Point${SP[sp] > 1 ? 's' : ''})`, [K('cast', {sp}), flag('preSp', sp), ...nx]]);
    o.push([`Take no ${num(F._fa) ? 'more ' : ''}actions`, [unflag('_fa')]]); return [ch(`Free actions: ${left} left.`, ...o)]; },
  preHit(c, s, h){ const F = F0(c), k = s.k || 'preHit'; F[k] = num(F[k]) + num(s.n); h.say(c, `${num(s.n)} Stamina off your enemy when the fight begins.`); return []; },
  /* Grool and Zagor */
  freeAtk(c, s, h){ const F = F0(c); if(F.groolSt == null) F.groolSt = 22; F._fr = num(F._fr) + 1; if(F._fr > num(s.n) || F.groolSt <= 0){ delete F._fr; return []; } const o = [], nx = [fn('freeAtk', s)];
    o.push(['Strike with your weapon (2 Stamina)', [fn('groolHit', {n:2}), ...nx]]); if(bowOk(c)) o.push(['Fire an arrow (2 Stamina)', [fn('groolHit', {n:2}), ...nx]]); if(hasI(c, 'Catapult')) o.push(['Fire the catapult (6 Stamina)', [drop('Catapult'), fn('groolHit', {n:6}), ...nx]]);
    if(canCast(c, 'Fireball')) o.push(['Cast a Fireball (5 Stamina)', [K('cast', {sp:'Fireball'}), fn('groolHit', {n:5}), ...nx]]); if(canCast(c, 'Thunderbolt')) o.push(['Cast a Thunderbolt (7 Stamina)', [K('cast', {sp:'Thunderbolt'}), fn('groolHit', {n:7}), ...nx]]);
    if(canCast(c, 'Death')) o.push(['Cast the Death Spell (his Skill is 9)', [K('cast', {sp:'Death'}), flag('groolSt', 0), ...nx]]);
    return [ch(`Free attack ${F._fr} of ${s.n} on Grool (Stamina ${F.groolSt}).`, ...o)]; },
  groolHit(c, s, h){ const F = F0(c); if(F.groolSt == null) F.groolSt = 22; F.groolSt = Math.max(0, F.groolSt - num(s.n)); h.say(c, `Grool: Stamina ${F.groolSt}.`); return []; },
  groolSpear(c, s, h){ return [dz('gsp', '2d6', 'The ballista: roll two dice against Grool’s Skill'), fn('groolSpear2')]; },
  groolSpear2(c, s, h){ const F = F0(c), k = F.groolSk != null ? num(F.groolSk) : 9; h.say(c, `${num(F.gsp)} against his Skill of ${k}.`); return num(F.gsp) <= k ? [st(-10, 'the ballista spear')] : [note('The huge spear misses you, just.')]; },
  rocks123(c, s, h){ const n = isH(c, 'stubble') ? 4 : 3, o = []; for(let i = 1; i <= n; i++) o.push(dz('rk', '2d6', `Round ${i} of ${n}: Grool drops a rock (roll two dice against his Skill)`), fn('rock2')); return o; },
  rock2(c, s, h){ const F = F0(c), k = F.groolSk != null ? num(F.groolSk) : 9; return num(F.rk) <= k ? [st(-2, 'a rock')] : [note('The rock sails past your head.')]; },
  grool172(c, s, h){ return [dz('gh', '1d6', 'Grool’s healing draught: roll one die and add 1'), fn('grool172b')]; },
  grool172b(c, s, h){ const F = F0(c); if(F.groolSt == null) F.groolSt = 22; F.groolSt = Math.min(22, F.groolSt + num(F.gh) + 1); h.say(c, `Grool: Stamina ${F.groolSt}.`); return []; },
  groolReset(c, s, h){ const F = F0(c); delete F.groolSt; delete F.groolSk; return []; },
  champHit(c, s, h){ const F = F0(c); F.hcSt = (F.hcSt == null ? 16 : num(F.hcSt)) - num(s.n); h.say(c, `The Hellhorn Champion: Stamina ${F.hcSt}.`); return []; },
  mummyFire(c, s, h){ const F = F0(c); F.mummySt = (F.mummySt == null ? 22 : num(F.mummySt)) - 8; F.mummyBurn = 1; return [note('The Mummy is alight: it loses 2 Stamina in each round of your fight.')]; },
  mummyLamp(c, s, h){ const F = F0(c); F.mummySt = (F.mummySt == null ? 22 : num(F.mummySt)) - 2; F.mummyBurn = 1; return [note('The Mummy burns: −2 now and 2 more in every later round.')]; },
  zagSk(c){ const F = F0(c); return Math.max(0, 16 - num(F.tal)); },
  z299(c, s, h){ const F = F0(c); return [note(`Zagor’s Skill is ${fnx.zagSk(c)} (16 less your ${num(F.tal)} Golden Talisman${num(F.tal) === 1 ? '' : 's'}); damage you have done him from a distance: ${num(F.zagDmg)}.`)]; },
  zcast(c, s, h){ const o = []; for(const sp of ['Fireball', 'Thunderbolt', 'Death']) if(canCast(c, sp)) o.push([`${sp} (${SP[sp]} Magic Points)`, [K('cast', {sp}), flag('zsp', sp)]]); return [ch('Which spell will you cast at Zagor?', ...o)]; },
  rnd93(c, s, h){ return [dz('ya', '2d6', 'Your Attack Strength: roll two dice'), dz('za', '2d6', `Zagor’s Attack Strength (Skill ${fnx.zagSk(c)}): roll two dice`), fn('rnd93b', s)]; },
  rnd93b(c, s, h){ const F = F0(c); let my = num(c.sk) + (F.curse153 ? -1 : 0); if(s.acid && !hasI(c, 'Catapult')) my -= 2; if(s.cat && isH(c, 'stubble', 'sallazar')) my -= 1;
    const you = num(F.ya) + my, him = num(F.za) + fnx.zagSk(c); h.say(c, `You ${you}, Zagor ${him}.`);
    if(s.spell) return [to(you > him ? 319 : 115)];
    if(you > him){ const d = s.acid ? 4 : s.cat ? 6 : 2; if(s.acid) H2.drop(c, 'Vial of acid'); F.zagDmg = num(F.zagDmg) + d; h.say(c, `You hit Zagor: ${d} damage (${F.zagDmg} in all).`); return []; }
    if(s.acid) H2.drop(c, 'Vial of acid'); F.zIll = 1; return [sk(-1, 'Zagor’s spell'), st(-2, 'Zagor’s spell')]; },
  after349(c, s, h){ const F = F0(c); return [to(F.zScreenGone && !F.zIll ? 31 : 299)]; },
  zagor74(c, s, h){ const F = F0(c); F.zagSkF = fnx.zagSk(c); F.zagStF = Math.max(1, 20 - 2 * num(F.dag) - num(F.zagDmg) + num(F.zagGain)); delete F.screen; h.say(c, `The Zagor-Demon: Skill ${F.zagSkF}, Stamina ${F.zagStF} (your ${num(F.dag)} Silver Daggers, ${num(F.zagDmg)} damage from a distance, ${num(F.zagGain)} gained on the steps). Any Magic Screen is dispelled.`); return []; },
  hag209(c, s, h){ const F = F0(c); F.hagScrGone = 1; const r = num(F.hagRnd); let o = [];
    if(r <= 2){ if(F.screen){ delete F.screen; o.push(note('Your Magic Screen stops her Fireball.')); } else o.push(st(F.fireRes ? -3 : -5, 'her free Fireball')); } else o.push(st(F.avN ? -1 : -2, 'her poisoned dagger'));
    o.push(st(-1, 'Wacket’s bite'), note('Her Magic Screen has dissipated: your spells will work on her now.')); return o; },
  /* the potions and items you can use out of a fight */
  consum(c){ const F = F0(c), o = [], below = num(c.st) < num(c.stI), chaos = !!F.clock;
    const pot = (nm, steps) => o.push([`Drink the ${nm}`, [drop(nm), ...(chaos ? [fn('chaos255'), fn('secsAdd', {n:20})] : []), ...steps]]);
    if(hasI(c, 'Potion of Stamina') && below) pot('Potion of Stamina', chaos ? [dz('cs', '1d6', 'Chaotic magic: roll one die for the Stamina you regain'), fn('chaosSt')] : [st(Math.ceil(num(c.stI) / 2), 'the Potion of Stamina')]);
    if(hasI(c, 'Potion of Luck') && num(c.lk) < num(c.lkI)) pot('Potion of Luck', chaos ? [lk(1, 'the Potion of Luck')] : [dz('pl', '1d6', 'Potion of Luck: roll one die (half, rounded up, is the Luck you regain)'), fn('potLk')]);
    if(hasI(c, 'Potion of Fire Resistance')) pot('Potion of Fire Resistance', [flag('fireRes')]);
    if(hasI(c, 'Potion of Flying') && F.clock) pot('Potion of Flying', [flag('flying')]);
    for(const [nm, n] of [['Herbal Liqueur', 4], ['Herbal restorative', 4]]) if(hasI(c, nm) && below) o.push([`Drink the ${nm} (+${n} Stamina)`, [drop(nm), st(n, nm)]]);
    if(hasI(c, 'Fountain water') && below) o.push([F.stairs ? 'Drink the fountain water (its magic has faded)' : 'Drink the fountain water (+4 Stamina)', [drop('Fountain water'), F.stairs ? note('It no longer heals.') : st(4, 'the fountain water'), item('Empty glass bottle')]]);
    if(hasI(c, 'Plague Antidote') && F.pl && Object.keys(F.pl).length) o.push(['Drink the Plague Antidote', [drop('Plague Antidote'), fn('cure1')]]);
    if(hasI(c, 'Anti-venom') && !F.avN) o.push(['Drink the Anti-venom (no poison for three fights)', [drop('Anti-venom'), flag('avN', 3)]]);
    if(hasI(c, 'Magic Ring') && mpOf(c) < num(F.mpI)) o.push(['Use a Magic Ring (+2 Magic Points)', [drop('Magic Ring'), K('mp', {n:2})]]);
    if(hasI(c, 'Neckerchief of Wizardry') && !F.wizUsed && mpOf(c) < num(F.mpI)) o.push(['Put on the Neckerchief of Wizardry (Magic Points to Initial)', [flag('wizUsed'), K('mp', {n:99})]]);
    if(F.hawkUse && !F.hawkDone){ if(mpOf(c) < num(F.mpI)) o.push(['Call on the Wand of the Hawk (once): Magic Points to Initial', [flag('hawkDone'), K('mp', {n:99})]]); if(below) o.push(['Call on the Wand of the Hawk (once): Stamina to Initial', [flag('hawkDone'), K('stFull')]]); }
    if(num(F.oat) > 0 && below) o.push(['Eat a slab of oatmeal (+4 Stamina)', [flag('oat', num(F.oat) - 1), st(4, 'the oatmeal')]]);
    if(hasI(c, 'Lantern oil') && F.lampDry) o.push(['Refill your lantern with oil', [drop('Lantern oil'), unflag('lampDry')]]);
    return o; },
  chaos255(c, s, h){ const F = F0(c); if(F.saw255) return []; F.saw255 = 1; return [callTo(255)]; },
  chaosSt(c, s, h){ return [st(Math.min(num(F0(c).cs), Math.ceil(num(c.stI) / 2)), 'the Potion of Stamina')]; },
  potLk(c, s, h){ return [lk(Math.ceil(num(F0(c).pl) / 2), 'the Potion of Luck')]; },
  spellOut(c, sp, steps){ const F = F0(c); const pre = [K('cast', {sp})]; if(F.clock) pre.push(fn('chaos255'), fn('lkT', {y:steps, n:[note('The chaotic magic: the spell fails.')], q:'Chaotic magic: Test your Luck for your spell'})); else pre.push(...steps); return pre; }
};
fnx.meal.toString; /* fight hooks below take (c, st, f, r, h) */
Object.assign(fnx, {
  keepSave(c, st, f, h){ for(const x of f.foes){ if(x.keep) F0(c)[x.keep] = Math.max(0, x.st); if(x.keepSk) F0(c)[x.keepSk] = num(x.sk); } return null; },
  grool166(c, st, f, h){ fnx.keepSave(c, st, f, h); const x = f.foes[0]; if(x.st > 0 && x.st <= 8) return [to(69)]; return null; },
  el157(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && x.st <= 4) return [to(239)]; return null; },
  zag264(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && x.st <= 2) return [to(264)]; return null; },
  doze(c, st, f, h){ if(f.rnd >= 3 && st.front){ delete st.front; h.say(c, 'The dozing Hellhorn joins the fight.'); } return null; },
  elem190(c, st, f, h){ const F = F0(c); if(f.last && f.last.t === 'hit' && !st._first){ st._first = 1;
      if(!magicW(c)){ const x = f.foes[0]; x.st += num(f.last.d); if(hasI(c, 'Crystal Oil')){ H2.drop(c, 'Crystal Oil'); F.oilNow = 1; h.chg(c, 'st', -2, {why:'the Elemental strikes while you oil your weapon'}); h.say(c, 'Your blow does nothing; you pour the oil on your weapon, which is magical for this fight.'); return null; }
        h.say(c, 'Your weapon passes through it harmlessly: you must flee.'); return [to(97)]; } }
    if(f.rnd % 3 === 0 && st._l3 !== f.rnd){ st._l3 = f.rnd; const r = h.roll ? null : null; }
    return null; },
  luck190(c, st, f, r, h){ if(f.rnd % 3 !== 0 || st._l3 === f.rnd) return null; if(!r) return {label:`Round ${f.rnd}: Test your Luck against the Elemental (two dice against your Luck of ${num(c.lk)})`, n:2};
    st._l3 = f.rnd; const ok = r[0] + r[1] <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); if(ok){ h.say(c, 'Lucky: you fight on.'); return null; } h.chg(c, 'st', -1, {why:'knocked down by the Elemental'}); st._e190 = f.rnd + 1; h.say(c, 'Unlucky: −1 to your Attack Strength next round.'); return num(c.st) <= 0 ? 'dead' : null; },
  horn174(c, st, f, r, h){ if(!r) return {label:'The Hellhorn’s blow: roll one die', n:1}; const F = F0(c), d = r[0];
    if(d === 1){ h.chg(c, 'st', 1, {why:'only a glancing blow'}); } else if(d === 5){ c.sk = num(c.sk) - 1; st._skLost = num(st._skLost) + 1; h.say(c, 'A special whip blow: −1 Skill until this fight ends.'); } else if(d === 6){ if(F.avN) h.say(c, 'The Anti-venom protects you from the poison.'); else h.chg(c, 'st', -2, {why:'the poisoned horns'}); }
    return num(c.st) <= 0 ? 'dead' : null; },
  champ124(c, st, f, r, h){ const won = f.as && f.as.rnd === f.rnd && Object.values(f.as.them).some(v => v > f.as.you); if(!won && !st._c2) return null;
    if(!st._c2){ if(!r) return {label:'The demonic axe: roll one die (a 6 does special damage)', n:1}; if(r[0] !== 6) return null; st._c2 = 1; return {label:'Special damage: roll one die on the table', n:1}; }
    if(st._c2 === 1){ if(!r) return {label:'Special damage: roll one die on the table', n:1}; const d = r[0]; st._c2 = 0;
      if(d <= 2) h.chg(c, 'st', -1, {why:'the demonic axe'}); else if(d === 3){ c.stI = num(c.stI) - 1; c.st = Math.min(num(c.st), num(c.stI)); h.say(c, '−1 Initial Stamina.'); } else if(d === 4){ c.skI = num(c.skI) - 1; c.sk = Math.min(num(c.sk), num(c.skI)); h.say(c, '−1 Initial Skill.'); }
      else if(d === 5){ const F = F0(c); F.mpI = Math.max(0, num(F.mpI) - 1); F.mp = Math.min(mpOf(c), F.mpI); h.say(c, '−1 Initial Magic Point.'); } else { f.foes[0].st -= 3; st._c2 = 2; return {label:'Frenzy! He loses 3 Stamina; roll two dice for the Stamina you lose', n:2}; }
      return num(c.st) <= 0 ? 'dead' : null; }
    if(!r) return {label:'Frenzy: roll two dice for the Stamina you lose', n:2}; st._c2 = 0; h.chg(c, 'st', -(r[0] + r[1]), {why:'the Champion’s frenzy'}); return num(c.st) <= 0 ? 'dead' : null; },
  colossus126(c, st, f, r, h){ const x = f.foes[0], fd = f.fd && f.fd._r === f.rnd ? f.fd[x.id] : null;
    if(fd && fd.length === 2 && fd[0] + fd[1] >= 11 && st._col !== f.rnd){ st._col = f.rnd; F0(c).colSt = Math.max(0, x.st); return {end:[to(170)]}; }
    const hit = f.as && f.as.rnd === f.rnd && f.as.them[x.id] > f.as.you; if(!hit || st._colH === f.rnd) return null; if(!r) return {label:'The Colossus’s club: roll one die (5 or 6 does 3)', n:1}; st._colH = f.rnd; if(r[0] >= 5) h.chg(c, 'st', -1, {why:'the heavy club'}); return num(c.st) <= 0 ? 'dead' : null; },
  acid167(c, st, f, r, h){ if(st._ac === f.rnd) return null; if(!r) return {label:'The Ogre’s acid: roll one die (a 6 spits acid)', n:1}; st._ac = f.rnd; if(r[0] === 6){ h.chg(c, 'st', -3, {why:'a blob of corrosive acid'}); } return num(c.st) <= 0 ? 'dead' : null; },
  vine287(c, st, f, r, h){ const won = f.as && f.as.rnd === f.rnd && Object.values(f.as.them).some(v => v > f.as.you); if(!won || num(st._vine) >= 3 || st._vr === f.rnd) return null;
    if(!r) return {label:`The vines: Test your Skill (two dice against ${num(c.sk)})`, n:2}; st._vr = f.rnd; if(r[0] + r[1] > num(c.sk)){ st._vine = num(st._vine) + 1; h.say(c, `The vines bind you: −${st._vine} to your Attack Strength.`); } else h.say(c, 'You shake off the vines.'); return null; },
  hammer352(c, st, f, r, h){ if(f.rnd % 2 !== 1 || st._hm === f.rnd) return null; const add = isH(c, 'stubble') ? 1 : 0;
    if(!r) return {label:`The Orc leader’s hammer: roll two dice against his Skill of 9${add ? ' (adding 1)' : ''}`, n:2}; st._hm = f.rnd; const t = r[0] + r[1];
    if(t >= 11){ const x = f.foes.find(y => y.st > 0); if(x){ x.st -= 2; h.say(c, `The hammer hits ${x.n} by accident: Stamina ${Math.max(0, x.st)}.`); } return null; }
    if(t + add <= 9){ h.chg(c, 'st', -2, {why:'the magical hammer'}); return num(c.st) <= 0 ? 'dead' : null; } h.say(c, 'The hammer misses you.'); return null; },
  post(c, st, f, r, h){ const F = F0(c); /* every round's fixed effects */
    if(!r && st._pr !== f.rnd){ st._pr = f.rnd;
      if(st.imp242 && f.rnd <= 2) h.chg(c, 'st', -3, {why:'the boiling oil'});
      if(st._mBurn) for(const x of f.foes) if(x.st > 0 && /Mummy/.test(x.n)){ x.st -= 2; h.say(c, `The Mummy burns: Stamina ${Math.max(0, x.st)}.`); }
      if(st._lion) for(const x of f.foes) if(x.st > 0){ x.st -= 2; h.say(c, `The magical lion: ${x.n} Stamina ${Math.max(0, x.st)}.`); }
      if(st._stars && num(st._starN) < 8){ const x = f.foes[0]; if(x.st > 0){ x.st -= 2; st._starN = num(st._starN) + 1; h.say(c, `A green star strikes the Dragon (${st._starN} of 8): Stamina ${Math.max(0, x.st)}.`); } }
      if(st.hag290){ F.hagRnd = f.rnd; const cat = f.foes.find(x => /Wacket/.test(x.n)), fd = cat && f.fd && f.fd._r === f.rnd ? f.fd[cat.id] : null; if(cat && cat.st > 0 && fd && fd[0] + fd[1] >= 11) return {end:[to(336)]}; }
      if(st._orc && num(st._orc) > 0){ const x = f.foes.find(y => y.st > 0 && /Orc|Goblin/.test(y.n) && !/Thulu/.test(y.n)); if(x){ x.st -= 3; st._orc--; h.say(c, `The Orc-slaying sword strikes ${x.n}: Stamina ${Math.max(0, x.st)}.`); } }
      if(F.keepAny) fnx.keepSave(c, st, f, h); }
    if(num(c.st) <= 0) return 'dead';
    const P = st._post2 && fnx[st._post2]; return P ? P(c, st, f, r, h) : null; },
  dmgRoll(c, st, f, r, h){ const T = st.foeDmgRoll; if(!r) return {label:'Its attack: roll one die', n:1}; const row = T.find(([a, b]) => r[0] >= a && r[0] <= b); let d = row ? row[2] : 2; const fire = r[0] >= 5;
    if(fire && F0(c).fireRes){ d = Math.ceil(d / 2); st._fr = 1; } h.chg(c, 'st', 2 - d, {why:fire ? 'fire breath' : 'its attack'}); return num(c.st) <= 0 ? 'dead' : null; }
});
const SPELLROUND = (c, st, f, r, h, opts) => { const B = book0, live = st.front ? f.foes.filter(x => x.st > 0).slice(0, st.front) : f.foes.filter(x => x.st > 0), x = live[0]; if(!x) return null;
  f.rnd++; let ys = B.fightAdj(c, st, 'sk', x, num(c.sk), f); if(opts.mod) ys += opts.mod; const you = (opts.best ? Math.max(r[0] + r[1], r[2] + r[3]) : r[0] + r[1]) + ys; const out = []; let hurt = 0;
  f.as = {rnd:f.rnd, you, them:{}};
  for(const y of (f.mode === 'all' ? live : [x])){ const fr = h.roll(2), fa = fr[0] + fr[1] + B.fightAdj(c, st, 'foe', y, num(y.sk), f); f.as.them[y.id] = fa;
    if(y === x && you > fa){ const d = opts.dmg(y); if(d === 'kill'){ y.st = 0; out.push(`${opts.name}: ${y.n} dies`); } else { y.st -= d; out.push(`${opts.name} (${you} to ${fa}): ${y.n} −${d}, Stamina ${Math.max(0, y.st)}`); } if(opts.onWin) opts.onWin(); }
    else if(fa > you){ const d = B.fightAdj(c, st, 'foeDmg', y, num(y.dmg) || num(st.foeDmg) || 2, f); h.chg(c, 'st', -d, {why:y.n}); hurt++; out.push(`${y.n} (${fa} to ${you}) wounds you, −${d}`); }
    else if(y === x) out.push(`${opts.name}: ${you} to ${fa}, ${opts.ruinTie ? 'the spell is wasted' : 'no harm done'}`); }
  if(opts.ruin && !out.some(o => /dies|−\d+, Stamina/.test(o) && !/wounds you/.test(o))) out.push('the spell is ruined');
  h.say(c, `Round ${f.rnd}: ${out.join('; ')}.`); return num(c.st) <= 0 ? 'dead' : null; };
const book0 = {id:'ff:54', sys:'ff', title:'Legend of Zagor', series:'Fighting Fantasy', start:'start', S, fn:fnx, potion:false, prov0:12, gold0:0,
  rulings:[{k:'r120', q:'Section 120 (the staff’s chevrons against the Hellhorn Champion) ends “Return to 233 to continue the fight”, but 233 is the hag’s room; the Champion is fought at 223.', why:'The printed 233 looks like a misprint for 223.', a:'Go back to the fight at 223, with his Stamina 8 lower.', b:'Go to 233 as printed.'},
    {k:'r260', q:'At 260 the colors of the stars on the chest (eight green stars, 205) give 392, but the paragraph of the stars is 292.', why:'The sage’s riddle (382) says the War Dragon falls to the stars; 392 is unrelated.', a:'Accept 392 and take you to 292, the green stars.', b:'As printed: 392 is a wrong answer.'}],
  kit:['Leather Armor', 'Small shield', 'Lantern', 'Backpack', 'Spare knife'],
  weapon:c => (c.sorW && c.sorW.n) || 'Your weapon',
  kitText:'Thin leather armor, a small shield, a lantern, a backpack with Provisions for 12 meals and a spare knife, plus your hero’s own weapon. You choose your hero and roll your scores and gold in the first steps of play.',
  setupRows:c => [['Hero', 'chosen in the first step of play']],
  startLine:'King Inan’s palace in Sanctuary.',
  fnDice:{lkT:(c, s) => [s.q || 'Test your Luck', 2, ''], skR:(c, s) => [s.q || 'Test your Skill', 2, '']},
  onRoll(c){ F0(c); },
  test(c, t){ const F = F0(c); let m;
    if((m = String(t).match(/^cast:(.+)$/))) return canCast(c, m[1]);
    if(t === 'metal') return metal(c); if(t === 'light') return light(c); if(t === 'bow') return bowOk(c); if(t === 'acid') return hasI(c, 'Vial of acid'); if(t === 'potion') return potions(c).length > 0;
    if(t === 'magicW') return magicW(c); if(t === 'zspell') return ['Fireball', 'Thunderbolt', 'Death'].some(s => canCast(c, s)); if(t === 'staffOk') return hasI(c, 'Onyx staff') && (F.staffOn || mpOf(c) >= 1);
    if(t === 'rope30') return cnt(c, 'Rope (10 metres)') >= 3 && (bowOk(c) || hasI(c, 'Magic Arrow')); if(t === 'bribe371') return hasI(c, 'Magic Ring') || num(F.tal) > 0 || num(F.dag) > 0 || potions(c).length > 0; },
  fightStart(c, st, f, h){ const F = F0(c), sec = String(c.g.sec);
    if(st._init) return; st._init = 1; st._m = 0; st._pm = [];
    const x0 = f.foes[0];
    for(const x of f.foes){ if(x.keep && num(F[x.keep]) > 0) x.st = num(F[x.keep]); if(x.keepSk && F[x.keepSk] != null) x.sk = num(F[x.keepSk]); if(x.keep) F.keepAny = 1; if(zag(x) && F.zagStF != null){ x.sk = F.zagSkF; x.st = F.zagStF; } }
    if(num(F.preHit) && x0){ x0.st -= num(F.preHit); h.say(c, `Your free actions: ${x0.n} starts at Stamina ${x0.st}.`); delete F.preHit; }
    if(num(F.dragonPre) && x0){ x0.st -= num(F.dragonPre); delete F.dragonPre; }
    if(st.mode === 'all' || st.front){} if(F.doze341 && sec === '174'){ st.front = 1; delete F.doze341; st.onRound = 'doze'; h.say(c, 'For the first three rounds you fight one Hellhorn; the other is still waking.'); }
    if(F.arrow196 && sec === '138' && x0){ x0.st -= 2; delete F.arrow196; }
    if(F.preSp){ if(F.preSp === 'Skill'){ st._m += 1; h.say(c, 'The Skill Spell: +1 to your Attack Strength for this fight.'); } else { st._fh = 3; h.say(c, 'Fast Hands: for the first three rounds use the Fast Hands attack.'); } delete F.preSp; }
    if(F.surpR1){ st._r1 = -num(F.surpR1); delete F.surpR1; }
    if(num(F.grabCurse) > 0){ st._m -= 1; F.grabCurse--; h.say(c, 'The Grabber’s curse: −1 to your Attack Strength.'); }
    if(F.mummyBurn && f.foes.some(x => /Mummy/.test(x.n))) st._mBurn = 1;
    if(F.lion189 && f.foes.some(x => /Dark Knight/.test(x.n))){ st._lion = 1; delete F.lion189; }
    if(F.stars292 && F.staffOn && f.foes.some(x => /War Dragon/.test(x.n)) && sec === '313') st._stars = 1;
    if(F.avN && !st._av){ st._av = 1; F.avN--; }
    if(num(F.hogN) > 0 && f.foes.some(x => METALFOES.test(x.n)) && !f.foes.some(drag)){ st._hog = 1; F.hogN--; h.say(c, `The Ironhog helps you (${F.hogN} fight${F.hogN === 1 ? '' : 's'} left).`); }
    /* plagues met in a room */
    if(F.pl && F._plSec !== sec){ F._plSec = sec; if(F.pl.vamp && f.foes.some(x => x.undead)) fnx.plLose(c, 'vamp', 2, h); if(F.pl.blood) fnx.plLose(c, 'blood', 1, h); }
    if(st.postRound && st.postRound !== 'post') st._post2 = st.postRound; else if(st.onWound !== undefined && 0) {}
    if(st.foeDmgRoll && !st.onWound) st.onWound = 'dmgRoll';
    st.postRound = 'post'; if(!st.onRound && F.keepAny && f.foes.some(x => x.keep)) st.onRound = 'keepSave'; if(st.elem190){ st.onRound = 'elem190'; st._post2 = 'luck190'; } },
  fightWon(c, st, h){ const F = F0(c); if(st._thief){ F.thiefN = num(F.thiefN) + 1; if(F.thiefN >= 3){ delete F.thief; st.win = [callTo(316), ...(st.win || [])]; } } if(st._skLost) c.sk = num(c.sk) + st._skLost; delete F.oilNow; if(st._fr) delete F.fireRes; if(st.zag207 && c.g.fight) F.zagGain = num(F.zagGain) + num(c.g.fight.rnd);
    for(const x of (c.g.fight ? c.g.fight.foes : [])){ if(x.keep) delete F[x.keep]; if(x.keepSk) delete F[x.keepSk]; } delete F.keepAny; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c), r = f ? f.rnd : 1, sec = String(c.g.sec);
    if(kind === 'sk'){ let k = v + num(st._m);
      const a = ARMC(c); if(a) k += a[1]; const W = WPN(c); const tgt = x || (f && f.foes.find(y => y.st > 0)); const dz_ = tgt && (drag(tgt) || zag(tgt)); if(W.length) k += Math.max(...W.map(w => dz_ ? w[1] : w[0]));
      if(r === 1 && st._r1) k += st._r1; if(st.elem190 && F.e190 && r === 1) k -= 1; if(st._e190 === r) k -= 1; if(st._vine) k -= num(st._vine);
      if(isH(c, 'stubble') && tgt && /Stone/.test(tgt.n)) k += 2; if(st._thief) k += 2;
      if(st.imp86) k -= num({anvar:4, braxus:3, sallazar:2, stubble:0}[hero(c)]) + (a && /plate/.test(a[0]) ? 1 : 0);
      if(st.imp242) k -= num({anvar:4, braxus:2, sallazar:1, stubble:0}[hero(c)]) + (a && /plate/.test(a[0]) ? 1 : 0);
      if(st.spider301 && !isH(c, 'stubble')) k -= 1; if(st.elranel && !hasI(c, 'Ring of Truesight')) k -= 1; if(st.hc223 && !F.avNow && !st._av) k -= 1;
      if(st.inv177 && F.orcInvis && f && f.foes[0].st > 0) k -= 2;
      if(F.jail && ['158', '83', '4'].includes(sec)) k -= 2; if(F.dark295 && ['10', '114', '186'].includes(sec)) k -= 2; if(F.fear296 && sec === '288') k -= 1;
      if(st.zag && F.curse153) k -= 1; if(st.zag && F.cleave133 && r <= 2) k -= 1; if(st.zag && F.trSk) k += num(F.trSk);
      if(st._orb) k += num(st._orb); if(st._head && st._head === r + 1) k -= 3; return k; }
    if(kind === 'foe'){ let k = v; const zd = drag(x) || zag(x); if(st._inv && !zd) k -= 2; if(F.cloakOn && hasI(c, 'Strange cloak') && !metal(c) && !zd) k -= 1; if(st._hog && x && METALFOES.test(x.n)) k -= 1;
      if(st._lion) k -= 2; if(st._stars && num(st._starN) >= 1) k -= 2; if(st.orcLead && isH(c, 'stubble')) k += 1; if(f && f._bound === r) k += 99; return k; }
    if(kind === 'dmg'){ let d = v; const tg = f && f.foes.find(y => y.st > 0); if((st.needMagic || st.elem190) && !magicW(c)) return 0; if(st.ghost114 && r <= 2) return 0; return d; }
    if(kind === 'foeDmg'){ let d = v; const fire = (n) => { if(F.fireRes){ st._fr = 1; return Math.ceil(n / 2); } return n; }; const scr = () => { if(F.screen){ delete F.screen; return true; } return false; };
      if(st.zag){ if(r === 1) d = 7; else if(r === 2) d = fire(5); else if(r === 3){ d = 2; c.sk = num(c.sk) - 1; } else if(r <= 5) d = st._av ? 1 : 3; else d = 2; }
      else if(st.hag290 && x && /Hag/.test(x.n)){ if(r <= 2) d = scr() ? 0 : fire(5); else d = st._av ? 1 : 2; }
      else if(st.ghost114 && r <= 2) d = scr() ? 0 : 4;
      else if(st.elf258 && r === 1) d = scr() ? 0 : fire(4);
      else if(st.elranel){ st._elh = num(st._elh) + 1; d = st._elh <= 6 && !st._av ? 3 : 1; }
      else if(st.zag207) d = st._av ? 1 : 2;
      else if(st.imp242 && r <= 2) d = 0;
      return d; }
    return v; },
  fightActs(c, st, f){ const F = F0(c), A2 = [], x0 = f.foes.find(y => y.st > 0); if(!x0) return A2; const noSpell = st.zag && false;
    const R = (label, n, run, hint) => A2.push({label, n, run, hint:hint || ''}); const N = (label, run, hint) => A2.push({label, noRoll:true, run, hint:hint || ''});
    const spellOk = sp => canCast(c, sp) && !(st.noBolt && (sp === 'Fireball' || sp === 'Thunderbolt')) && !(st.hag290 && !F.hagScrGone && /Hag/.test(x0.n) && false);
    const pay = sp => { castSteps(c, sp); };
    if(f.rnd === 0){
      if(!st._pre){ for(const sp of ['Skill', 'Fast Hands']) if(canCast(c, sp)) N(`Cast ${sp === 'Skill' ? 'the Skill Spell (+1 this fight)' : 'Fast Hands (best of two rolls for three rounds)'}: ${SP[sp]} Magic Point${SP[sp] > 1 ? 's' : ''}`, (c, f, r, h) => { pay(sp); st._pre = 1; if(sp === 'Skill') st._m += 1; else st._fh = 3; h.say(c, `You cast ${sp}.`); return null; }); }
      if(F.thief && !st._thief && !f.foes.some(drag) && !['39', '82', '74'].includes(String(c.g.sec))) N('Have the thief help in this fight (+2; he helps in three fights)', (c, f, r, h) => { st._thief = 1; h.say(c, 'The thief fights beside you.'); return null; });
      if(!st._inv && !f.foes.some(y => drag(y) || zag(y))){ if(num(F.neckInv) > 0) N(`Use the Neckerchief of Invisibility (${F.neckInv} use${F.neckInv > 1 ? 's' : ''} left)`, (c, f, r, h) => { F.neckInv--; st._inv = 1; h.say(c, 'Your enemies can hardly see you: −2 to their Attack Strength.'); return null; });
        if(hasI(c, 'Potion of Invisibility')) N('Drink the Potion of Invisibility', (c, f, r, h) => { H2.drop(c, 'Potion of Invisibility'); st._inv = 1; h.say(c, 'You are invisible for this fight: −2 to their Attack Strength.'); return null; }); }
      if(hasI(c, 'Crystal Oil') && !F.oilNow) N('Pour the crystal oil on your weapon (magical for this fight)', (c, f, r, h) => { H2.drop(c, 'Crystal Oil'); F.oilNow = 1; h.say(c, 'Your weapon is magical for this fight.'); return null; });
      if(hasI(c, 'Orcbane') && f.foes.some(y => /Orc/.test(y.n))) N('Apply the Orcbane to your weapon', (c, f, r, h) => { H2.drop(c, 'Orcbane'); st._ob = 6; h.say(c, 'For the first six rounds your hits on Orcs do 2 extra.'); return null; });
      if(hasI(c, 'Lava Sphere') && !f.foes.some(y => zag(y) || drag(y))) R(`Throw the Lava Sphere${F.lavaOn ? '' : ' (1 Magic Point to activate)'}: one die for each enemy`, Math.min(4, f.foes.filter(y => y.st > 0).length), (c, f, r, h) => { if(!F.lavaOn){ F.lavaOn = 1; F.mp = mpOf(c) - 1; } H2.drop(c, 'Lava Sphere'); f.foes.filter(y => y.st > 0).forEach((y, i) => { y.st -= r[i] || 0; }); h.say(c, `The Lava Sphere explodes: ${f.foes.map(y => y.n + ' ' + Math.max(0, y.st)).join(', ')}.`); return null; });
    }
    if(num(F.orb) > 0) N(`Use the Orb of the Templar (+1 Skill this fight; ${F.orb} left)`, (c, f, r, h) => { F.orb--; st._orb = num(st._orb) + 1; h.say(c, 'The Orb’s power: +1 to your Skill for this fight.'); return null; });
    if(hasI(c, 'Orc-slaying sword') && !num(st._orc) && mpOf(c) >= 1 && f.foes.some(y => y.st > 0 && /Orc/.test(y.n) && !/Thulu/.test(y.n))) R('Activate the Orc-slaying sword (1 Magic Point): roll one die, add 2, for its rounds', 1, (c, f, r, h) => { F.mp = mpOf(c) - 1; st._orc = r[0] + 2; h.say(c, `The sword flies for ${st._orc} rounds.`); return null; });
    if(hasI(c, 'Genie bottle') && !x0.undead && !drag(x0) && !zag(x0) && !/Golem|Animated|Zagor/.test(x0.n)) N(`Summon the genie to paralyze ${x0.n}`, (c, f, r, h) => { H2.drop(c, 'Genie bottle'); x0.st = 0; h.say(c, `The genie paralyzes ${x0.n}: you overcome it.`); return null; });
    if(hasI(c, 'Vial of grave dust') && x0.undead) N(`Fling the grave dust over ${x0.n} (half its Stamina)`, (c, f, r, h) => { H2.drop(c, 'Vial of grave dust'); const d = Math.ceil(x0.st / 2); x0.st -= d; h.say(c, `${x0.n} −${d}, Stamina ${x0.st}.`); return null; });
    if(num(st._fh) > 0) R(`Attack with Fast Hands (${st._fh} round${st._fh > 1 ? 's' : ''} left): roll twice, take the higher`, 4, (c, f, r, h) => { st._fh--; return SPELLROUND(c, st, f, r, h, {best:1, name:'Fast Hands', dmg:y => book0.fightAdj(c, st, 'dmg', y, 2, f)}); });
    if(st.head28 || st.head138){ const hz = f.foes.find(y => y.st > 0 && !y._head); if(hz && hz === x0) R(`Strike at ${hz.n}’s head (−3 to your Attack Strength this round)`, 2, (c, f, r, h) => SPELLROUND(c, st, f, r, h, {mod:-3, name:'A head strike', dmg:y => { y._head = 1; y.sk -= 2; const extra = st.head28 ? 6 : 4; h.say(c, 'You knock off the circlet!'); return extra; }})); }
    if(hasI(c, 'Vial of acid')) R('Fling a vial of acid (4 Stamina if you win the round)', 2, (c, f, r, h) => { H2.drop(c, 'Vial of acid'); return SPELLROUND(c, st, f, r, h, {name:'The acid', dmg:() => 4}); });
    const circ = st.elf258 && F.circles306 ? -2 : 0;
    if(st.hag290 && !F.hagScrGone && ['Fireball', 'Thunderbolt', 'Death'].some(sp => canCast(c, sp)) && f.foes.some(y => /Hag/.test(y.n) && y.st > 0)) N('Cast a spell at the hag', (c, f, r, h) => { const sp = ['Fireball', 'Thunderbolt', 'Death'].find(s => canCast(c, s)); pay(sp); fnx.keepSave(c, st, f, h); F.hagRnd = f.rnd; return [to(209)]; });
    else {
      if(spellOk('Fireball')) R('Cast a Fireball instead of attacking (2 Magic Points, 5 Stamina)', 2, (c, f, r, h) => { pay('Fireball'); return SPELLROUND(c, st, f, r, h, {mod:circ, name:'Your Fireball', dmg:() => 5, ruin:1}); });
      if(spellOk('Thunderbolt')) R('Cast a Thunderbolt instead of attacking (3 Magic Points, 7 Stamina)', 2, (c, f, r, h) => { pay('Thunderbolt'); return SPELLROUND(c, st, f, r, h, {mod:circ, name:'Your Thunderbolt', dmg:() => 7, ruin:1}); });
      if(canCast(c, 'Death') && num(x0.sk) <= 9 && !x0.undead && !zag(x0)) R(`Cast the Death Spell on ${x0.n} (3 Magic Points)`, 2, (c, f, r, h) => { pay('Death'); return SPELLROUND(c, st, f, r, h, {mod:circ, name:'The Death Spell', dmg:() => 'kill', ruin:1}); });
    }
    if(F.staminaCombat && mpOf(c) >= 3 && num(c.st) < num(c.stI)) R('Cast the combat Stamina Spell (3 Magic Points)', 2, (c, f, r, h) => { F.mp = mpOf(c) - 3; return SPELLROUND(c, st, f, r, h, {mod:circ, name:'The Stamina Spell', dmg:() => { h.chg(c, 'st', Math.ceil(num(c.stI) / 2), {why:'the Stamina Spell'}); return 0; }}); });
    return A2; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start' || !hero(c)) return []; const F = F0(c), o = [...fnx.consum(c)];
    if(num(c.prov) > 0 && num(c.st) < num(c.stI)) o.unshift(['Eat a meal of Provisions (+4 Stamina)', [{t:'prov', n:-1}, st(4, 'a meal'), ...(F.clock ? [fn('secsAdd', {n:80})] : [])]]);
    const cast = (sp, label, steps) => { if(canCast(c, sp)) o.push([label, fnx.spellOut(c, sp, steps)]); };
    if(canCast(c, 'Create Food') && num(c.prov) < 12){ for(const [m, p0] of [[1, 1], [2, 3], [3, 5]]) { const p = Math.min(p0, 12 - num(c.prov)); if(mpOf(c) >= m && (isH(c, 'sallazar') || hasI(c, 'Scroll: Create Food'))) o.push([`Cast Create Food with ${m} Magic Point${m > 1 ? 's' : ''} (+${p} Provisions)`, fnx.spellOut(c, 'Create Food', [prov(p)]).map(x => x.f === 'cast' ? Object.assign({}, x, {n:m}) : x)]); } }
    if(num(c.lk) < num(c.lkI)) cast('Luck', 'Cast the Luck Spell (1 Magic Point, +1 Luck)', [lk(1, 'the Luck Spell')]);
    if(!light(c)) cast('Light', 'Cast a Light Spell (1 Magic Point): a sphere of light to use as a lantern', [flag('lightBall')]);
    if(!F.screen) cast('Magic Screen', 'Cast a Magic Screen (2 Magic Points): the next spell cast at you fails', [flag('screen'), ...(String(c.g.sec) === '197' || String(c.g.sec) === '277' ? [flag('screenTower')] : [])]);
    if(num(F.steal) < 2 && canCast(c, 'Steal Treasure')) o.push(['Cast Steal Treasure (5 Magic Points)', [ch('Summon which treasure?', ['A Golden Talisman', fnx.spellOut(c, 'Steal Treasure', [flag('steal', num(F.steal) + 1), flag('tal', num(F.tal) + 1)])], ['A Silver Dagger', fnx.spellOut(c, 'Steal Treasure', [flag('steal', num(F.steal) + 1), flag('dag', num(F.dag) + 1)])])]]);
    if(F.staminaSpell && mpOf(c) >= 1 && num(c.st) < num(c.stI)) o.push(['Cast the Stamina Spell (1 Magic Point, half your Initial Stamina)', [K('mp', {n:-1}), ...(F.clock ? [fn('chaos255'), fn('secsAdd', {n:20})] : []), st(Math.ceil(num(c.stI) / 2), 'the Stamina Spell')]]);
    if(hasI(c, 'Magical torch') && !F.torchOn && mpOf(c) >= 1) o.push(['Prime the magical torch (1 Magic Point)', [K('mp', {n:-1}), flag('torchOn')]]);
    if(hasI(c, 'Strange cloak') && !F.cloakOn && mpOf(c) >= 1) o.push(['Prime the strange cloak (1 Magic Point)', [K('mp', {n:-1}), flag('cloakOn')]]);
    if(hasI(c, 'Sir Davian’s ring') && !F.noFood && mpOf(c) >= 1) o.push(['Prime Sir Davian’s ring (1 Magic Point): no food needed', [K('mp', {n:-1}), flag('noFood')]]);
    if(hasI(c, 'Sir Davian’s plate mail') && !F.davian && isH(c, 'braxus') && mpOf(c) >= 1) o.push(['Prime Sir Davian’s plate mail (1 Magic Point, +2)', [K('mp', {n:-1}), flag('davian')]]);
    if(metal(c)) o.push(['Take off your metal armor', [flag('noMetal')]]); else if(F.noMetal) o.push(['Put your metal armor back on', [unflag('noMetal')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c); if(!hero(c)) return []; const r = [['Hero', HERO[hero(c)].n], ['Magic Points', `${mpOf(c)} of ${num(F.mpI)}`], ['Golden Talismans', String(num(F.tal))], ['Silver Daggers', String(num(F.dag))]];
    const a = ARMC(c); if(a) r.push(['Armor', `${a[0]}${a[1] ? ' (+' + a[1] + ')' : ''}`]); if(F.pl && Object.keys(F.pl).length) r.push(['Plague', Object.keys(F.pl).map(k => k[0].toUpperCase() + k.slice(1)).join(', ')]);
    if(F.clock) r.push(['Seconds', String(num(F.secs))]); if(F.thief) r.push(['Thief', `${3 - num(F.thiefN)} fights left`]); if(num(F.oat)) r.push(['Oatmeal slabs', String(F.oat)]); return r; }
};
/* every section marks itself visited, after the plague checks for a new room */
for(const k of Object.keys(S)) S[k].s.unshift(fn('secIn', {n:k}), flag('v' + k));
S['120'].s = S['120'].s.map(x => x);
const T2M = {info22:['81', '108', '176', '392', '351', '66', '239', '157'], wheel262:['106', '181', '291', '328', '243', '213', '121'], elf315:['239', '9'], lk247:['270', '360'], pit191:['26', '84'], gamble32:['173'], keys118:['70', '210', '51'], glyph182:['229', '253', '397'], after349:['31', '299'], rnd93:['319', '115'], dash8:['222'], free:[], chaos255:['255']};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'win', 'to', 'then', 'fail', 'back']){ const v = x[k]; if((k === 'y' || k === 'n') && (typeof v === 'number' || typeof v === 'string') && !['spot', 'skX'].includes(x.f)) continue; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); }
    if(x.f === 'pz' && PZA[x.key]) o.push(String(PZA[x.key])); if(x.f === 'pz' && x.fail != null) o.push(String(x.fail)); if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff54 = book0;
})();
