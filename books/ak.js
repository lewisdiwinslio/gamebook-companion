/* Arena of Khazan (Ken St. Andre, Flying Buffalo 1979), sections 1A to 34D with their parts (2A2, 2A3, 2A4 ...).
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by guided.js (the Arena module: akFoe, akOdds, akMissile, akWin and the rest). */
window.BOOKS = window.BOOKS || {};
(function(){
const to = id => ({t:'goto', to:id});
const note = x => ({t:'note', x});
const end = kind => ({t:'end', kind});
const A = x => Array.isArray(x) ? x.map(y => typeof y==='string' ? to(y) : y) : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o: o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const iff = (test, pass, fail) => ({t:'if', test, pass: A(pass), fail: fail==null ? [] : A(fail)});
const sr = (lvl, attr, pass, fail) => ({t:'sr', lvl, attr, pass: A(pass), fail: A(fail)});
const ap = n => ({t:'ap', n});
const flag = (k, v) => ({t:'setFlag', k, v});
const stat = (a, op, v, o) => Object.assign({t:'stat', a, op, v}, o||{});
const ret = part => ({t:'akRet', part});
const hurt = (n, o) => Object.assign({t:'akHurt', n}, o||{});
const fight = o => Object.assign({t:'fight', ak:true}, o);
const foe = o => Object.assign({t:'akFoe'}, o);
const down = v => ({t:'akDown', v});
const speed = {t:'akSpeed'};

/* the checks the book makes after any exchange of blows */
const dis = () => iff('akbig', '1A', '1B');                                   /* a beast or monster finishes you; anyone else lets you lie */
const chk = (cont, disTo) => [iff('akDown', '34A', [iff('CON<1', '1A', [iff('disabled', disTo || [dis()], A(cont))])])];
const youChk = (cont, disTo) => [iff('CON<1', '1A', [iff('disabled', disTo || [dis()], A(cont))])];
/* regular combat against the Arena foe(s); disabled (CON 5 or less) ends it */
const melee = (o, disTo) => fight(Object.assign({koAt:5, koSay:'Your CON is down to 5: you are disabled.', lose:A(disTo || [dis()]), win:[to('34A')]}, o||{}));

/* a foe's paragraph: intro (create the foe, then the odds), then part 2 magic, part 3 missiles or dodging, part 4 close combat */
const MISS_LARGE = {pb:'19B', near:'15F', far:'22F', ext:'24D'}, MISS_HUGE = {pb:'3F', near:'6C', far:'7D', ext:'8D'}, MISS_SMALL = {pb:'14B', near:'17B', far:'18D', ext:'18F'};
const missOpts = M => M ? [['Missile: point-blank', M.pb, 'missile'], ['Missile: near', M.near, 'missile'], ['Missile: far', M.far, 'missile'], ['Missile: extreme range', M.ext, 'missile']] : [];
const magicPart = (id, next) => ch('Magic before the fight?', ['Cast a spell (only what Khara Khang allows)', [flag('akRow', id+'2'), to('20B')], 'magicUser'], ['No magic', next]);
function page(S, id, spec, o){
  S[id] = {s:[...(o.pre||[]), foe(Object.assign({base:id}, spec, o.keep ? {keepOdds:true} : {})), ...(o.post||[]), o.keep ? iff('akOddsSet', id+'2', '20A') : to(o.odds===false ? id+'2' : '20A')]};
  S[id+'2'] = {s:[magicPart(id, id+'3')]};
  S[id+'3'] = {s:[ch(o.q3 || 'Before you close in', ...missOpts(o.miss), ...(o.dodge ? [o.dodge] : []), [o.melee3 || 'Close in for hand-to-hand combat', id+'4'])]};
  S[id+'4'] = {s:[to(o.melee)]};
}

const bet = then => ({t:'num', q:'Bet on yourself? Gold pieces you wager (0 for none; never more than 1000).', k:'akBet', min:0, max:1000, maxGold:true, quick:[0], btn:'Place the bet', say:'Your bet:', then});
const odds = then => [{t:'roll', sides:10, q:'Randomize 1 to 10: the basic number for the odds', set:'ak10'}, {t:'akOdds'}, bet(then)];
/* the hero brings a missile weapon from his own rulebook's charts (the app's hero sheet holds one main weapon) */
const MISS_KINDS = ['Bow', 'Crossbow', 'Sling', 'Javelin', 'Spear', 'Darts'];
const addMiss = (q, then) => ch(q, ...MISS_KINDS.map(n => [n, [{t:'num', q:`Your ${n.toLowerCase()}: its dice, from your rulebook's missile chart`, k:'mwd', min:1, max:20, btn:'OK', say:'Dice', then:[
    {t:'num', q:'And its adds (0 if none)?', k:'mwa', min:0, max:99, btn:'OK', say:'Adds', then:[
    {t:'num', q:'What does it cost you now? (0 if your hero already owns it)', k:'mwc', min:0, max:100000, btn:'Take it', say:'Cost', then:[{t:'akAddMiss', n}, ...A(then)]}]}]}]]), ['No missile weapon', A(then)]);
const S = {};

/* ---------- getting into the Arena ---------- */
S.start = {s:[note('Bring any character. If the text does not say you can do something, you cannot: Khara Khang negates it. Disabled means CON (or ST, for a monster) at 5 or less.'), sr(1, 'LK', '13A', '14A')]};
S['13A'] = {s:[note('Contract: at least 3 fights. With no gear of your own, the Arena lends you a broadsword (3 dice + 4, needs ST 15) for the first fight.'),
  iff('weapon', [], [{t:'wpn', w:{n:'Broadsword (Arena loan)', d:3, a:4, minST:15}}, {t:'akSet', v:{loan:true}}]),
  {t:'akSet', v:{contract:3}},
  iff('missile', '13Ab', [addMiss('Do you carry a missile weapon besides your main weapon (bow, crossbow, sling, javelin, spear, darts)? Use your rulebook\'s charts.', '13Ab')])]};
S['13Ab'] = {s:[ch('Buy magic from the Arena wizards before you learn your foe?', ['Buy magic (you need more than 50 gp)', '28B', 'gold>=51'], ['No: the sun is bright, the sand is hot', '13Ar'])]};
S['13Ar'] = {s:[{t:'roll', d:'2d6', q:'Roll two dice for your foe: the A paragraph of that page', tbl:{2:[to('2A')],3:[to('3A')],4:[to('4A')],5:[to('5A')],6:[to('6A')],7:[to('7A')],8:[to('8A')],9:[to('9A')],10:[to('10A')],11:[to('11A')],12:[to('12A')]}}]};
S['14A'] = {s:[note('Captured by the slavers of Khazan: you lose all your money, weapons, armor and belongings. Win 3 fights and you go free with your winnings.'),
  {t:'loseGear', weapon:true, armor:true, money:true, items:true},
  {t:'akSet', v:{slave:'slaver', loan:true, contract:3}},
  iff('wizard', [{t:'wpn', w:{n:'Sax (Arena loan)', d:2, a:5}}], [{t:'wpn', w:{n:'Broadsword (Arena loan)', d:3, a:4, minST:15}}]),
  {t:'armor', arm:{n:'Leather armor (Arena loan)', h:6}},
  note('The weapon and armor are a loan: you pay the going rate as soon as you win any prize money.'), to('13Ar')]};

/* ---------- the odds, defeat, healing, contracts ---------- */
S['20A'] = {s:[...odds([ret(2)])]};
S['1B'] = {s:[note('You lie at the mercy of the crowd.'), {t:'akLose'}, {t:'akMercy', pass:[note('Thumbs up: you are spared.'), to('26B')], fail:[note('Thumbs down.'), to('1A')]}]};
S['1A'] = {s:[{t:'akLose'}, end('dead')]};
S['1E'] = {s:[note('This paragraph does not exist in the book.'), to('1A')]};
S['26B'] = {s:[flag('akHealed', false), iff('akHurtYou', [
    ch('Healing before your next fight: 100 gp per CON point.', ['Buy healing', [{t:'num', q:'How many CON points do you buy (100 gp each)?', k:'akHb', min:0, max:999, btn:'Pay', say:'You buy', then:[{t:'akHeal', k:'akHb', per:100}, to('26Bc')]}], 'gold>=100'],
      ['Poor Baby yourself (1 CON a day)', [{t:'roll', sides:10, q:'Days before your next fight (1 to 10)', set:'akDays'}, {t:'akHeal', free:'akDays'}, to('26Bc')], 'wizard'],
      ['No healing', '26Bc'])], '34C')]};
S['26Bc'] = {s:[iff('flag:akHealed', '34C', [iff('akBadHurt', [iff('gold>=100', '34C', '27B')], '34C')])]};
S['27B'] = {s:[ch('The Empire of Khazan offers to pay for your healing: you become an Arena slave until you repay ten times the cost, and lose the right to magic prize weapons and to meet the Empress.',
  ['Accept', [{t:'num', q:'What does the healing cost at 100 gp per CON point?', k:'akDebtC', min:0, max:100000, btn:'OK', say:'Healing costs', then:[{t:'akDebt', k:'akDebtC'}, {t:'akSet', v:{slave:'empire', forfeit:true}}, {t:'heal'}, to('34C')]}]],
  ['Refuse', '28A'])]};
S['28A'] = {s:[note('The Arena does not keep the penniless and helpless alive.'), to('1A')]};

S['34A'] = {s:[{t:'akWin'}, to('34A5')]};
S['34A5'] = {s:[iff('akHurtYou', '26B', '34A6')]};
S['34A6'] = {s:[note('You may buy new equipment from the rules now.'), addMiss('Add a missile weapon from your rulebook\'s charts?', '34C')]};
S['34C'] = {s:[{t:'akNext'}, iff('akEmpire', '34Ce', '34Cn')]};
S['34Ce'] = {s:[ch('You are an Arena slave of Khazan until you pay back your debt.', ['Pay your debt and go free', [{t:'akPayDebt'}, to('34Cn')], 'akCanPay'], ['Into the Arena again', '28B'])]};
S['34Cn'] = {s:[
  iff('akSlave', [iff('akwins>=3', [note('Three victories: you are free, with your winnings.'), {t:'akSet', v:{slave:false}}, to('34Cf')], [ch('Your next fight', ['Into the Arena again', '28B'])])],
  [iff('akfights>=10', [iff('akForfeit', [note('As a former slave of the Empire you have lost the right to meet the Empress.'), '26D'], '30F')], [iff('akfights>=3', [iff('flag:ak7', '26D', '34Cf')], [ch('Your next fight', ['Into the Arena again', '28B'])])])])]};
S['34Cf'] = {s:[ch('Your contract is complete. The management offers 1000 gp to sign for 7 more fights.',
  ['Sign for 7 more fights (+1000 gp)', [{t:'money', n:1000, unit:'gp'}, flag('ak7', true), to('26D')]],
  ['Leave the Arena with everything you have won', [note('Mark 26D on your card in case you come back with this hero.'), end('out')]])]};
S['26D'] = {s:[flag('ak7', true), iff('akfights>=10', [iff('akForfeit', [ch('You have survived ten fights.', ['Fight on', '28B'], ['Leave the Arena', [end('out')]])], '30F')], [
    iff('akfights>=9', [flag('akForced','12A'), to('28B')], [iff('akfights>=8', [flag('akForced','11A'), to('28B')], [iff('akfights>=7', [flag('akForced','10A'), to('28B')], [flag('akForced',''), to('28B')])])])])]};
S['28B'] = {s:[ch('Buy magic from the Arena wizards before you learn your foe?', ['Buy enchantments', [{t:'custom', fn:'akBuy', then:[to('28Bx')]}], 'gold>=51'], ['No magic', '28Bx'])]};
S['28Bx'] = {s:[iff('flag:akForced', [{t:'goForced'}], '13Ar')]};
S['30F'] = {s:[ap(10000), {t:'perk', k:'deathBoon', name:"Lerotra'hh's kiss", note:'Once only: if you are killed but not dismembered, you come back to life an hour later with CON 10.'},
  note('Ten fights survived: the Death Goddess receives you in the Royal Box.'), end('out')]};

/* ---------- 2: Giants ---------- */
page(S, '2A', {type:'giant', name:'Giant', cls:'char', gen:{ST:50, CON:50}, dice:10, ar:10}, {miss:MISS_HUGE, dodge:['Dodge it for a turn to see what it does', '25F'], melee:'21A'});
S['21A'] = {s:[iff('huge', [melee({})], [melee({akMode:'giant'})])]};
S['25F'] = {s:[speed, sr('f1', 'SPD', [note('The club misses you.'), to('2A4')], [{t:'akFoeAll'}, ...youChk([ch('Still on your feet', ['Magic now', '2A2'], ['Draw your weapon and fight', '21A'])], ['1B'])])]};

/* ---------- 3: Gremlins ---------- */
page(S, '3A', {type:'gremlin', name:'Gremlin', cls:'char', gen:{ST:7, IQ:8, LK:17, CON:7, DEX:9, CHR:7}, sexDie:true, fixedAdds:3, femaleAdds:5, dice:3}, {melee:'23A'});
S['3A3'] = {s:[ch('Before you close in', ['Missile weapon (a level 1 Speed roll first)', [speed, sr('f1', 'SPD', '11C', '12C')], 'missile'], ['Close in', '3A4'])]};
S['11C'] = {s:[note('Its spear misses you; it charges.'), to('13E')]};
S['12C'] = {s:[hurt('3d6', {label:'Its spear'}), ...youChk('13E', ['1B'])]};
S['23A'] = {s:[melee({rounds:1, after:{won:[to('13E')], lost:[to('23A')], even:[to('23A')]}})]};
S['13E'] = {s:[note('The Gremlin grapples you with its dagger (2 dice + 1): only a dagger, or your bare hands at 1 die.'), {t:'akFoeWpn', d:2, plus:1}, melee({daggerOnly:true})]};

/* ---------- 4: Hobbits ---------- */
page(S, '4A', {type:'hobbit', name:'Hobbit', cls:'char', kin:'Hobb', dice:2, wadds:4}, {miss:MISS_SMALL, dodge:['Wait and dodge for a turn', '23B'], melee:'14E'});
S['23B'] = {s:[iff('akfoeDEX>=16', '2C', [{t:'roll', d:'1d6', q:'Roll a die: odd and the bola gets you', tbl:{1:[to('2C')],3:[to('2C')],5:[to('2C')],2:[to('23B2')],4:[to('23B2')],6:[to('23B2')]}}])]};
S['23B2'] = {s:[ch('The bola misses you.', ['Cast a spell', [flag('akRow','23B2'), to('20B')], 'magicUser'], ['Missile weapon', '15B', 'missile'], ['Close in', '14E'])]};
S['2C'] = {s:[note('Entangled in a bola: the Hobbits get a free attack with their knives.'), {t:'akFoeAll'}, ...youChk([sr('f1', 'DEX', '14E', '2C')], ['1B'])]};
S['15B'] = {s:[sr('f3', 'DEX', [{t:'akMissile'}, iff('akDown', '34A', '14E')], '14E')]};
S['14E'] = {s:[note('In close with the flensing knives: only a knife, or your hands (1 die). Each turn a level 1 Luck roll; a miss costs you the difference off CON.'), melee({akMode:'hobbit', daggerOnly:true})]};

/* ---------- 5: Dwarves ---------- */
page(S, '5A', {type:'dwarf', name:'Dwarf', cls:'char', kin:'Dwarf', dice:4, ar:11}, {miss:MISS_SMALL, dodge:['Evade for the first turn to study its attack', '23C'], melee:'16A'});
S['23C'] = {s:[ch('The Dwarf comes in fast: one spell or one point-blank shot.', ['Cast a spell', [flag('akRow','23C2'), to('20B')], 'magicUser'], ['Point-blank shot', '14B', 'missile'], ['Hand-to-hand', '16A'])]};
S['16A'] = {s:[note('No time for spells. Each turn a saving roll on your LK or DEX (whichever is higher), one level higher each turn; a miss costs the difference.'), melee({akMode:'dwarf'})]};

/* ---------- 6: Human warriors ---------- */
page(S, '6A', {type:'man', name:'Human warrior', plural:'Human warriors', cls:'char', gen:{ST:'b4', IQ:'b4', LK:'b4', CON:'b4', DEX:'b4', CHR:'b4'}, dice:3, wadds:4, ar:10}, {miss:MISS_LARGE, dodge:['Dodge for the first turn to see how they attack', '23D'], melee:'15A'});
S['23D'] = {s:[ch('The warriors move in cautiously.', ['Cast a spell', [flag('akRow','23D2'), to('20B')], 'magicUser'], ...missOpts(MISS_LARGE), ['Hand-to-hand', '15A'])]};
S['15A'] = {s:[sr('f1', 'IQ', '27F', [note('He finds a weakness and trips you: a free turn.'), {t:'akFoeAll'}, ...youChk('27F', ['1B'])])]};
S['27F'] = {s:[melee({})]};

/* ---------- 7: Orcs ---------- */
page(S, '7A', {type:'orc', name:'Orc', cls:'char', gen:{ST:'d4', CON:'d4', CHR:'d2'}, dice:6, ar:10}, {miss:MISS_LARGE, dodge:['Dodge and run for the first turn', '22C'], melee:'18A'});
S['22C'] = {s:[note('He throws all three javelins: a level 1, 2 and 3 Luck roll; each miss is 2 dice plus his adds.'),
  sr('f1', 'LK', [], [{t:'akHurt', n:'2d6', label:'A javelin', plusAdds:true}]), ...youChk([], ['1B']),
  sr('f2', 'LK', [], [{t:'akHurt', n:'2d6', label:'A javelin', plusAdds:true}]), ...youChk([], ['1B']),
  sr('f3', 'LK', [], [{t:'akHurt', n:'2d6', label:'A javelin', plusAdds:true}]), ...youChk('18A', ['1B'])]};
S['18A'] = {s:[note('Agility matters: each turn you and each Orc make a level 2 DEX roll; a miss costs the difference off CON.'), melee({akMode:'orc'})]};

/* ---------- 8: Ogres ---------- */
page(S, '8A', {type:'ogre', name:'Ogre', cls:'char', gen:{ST:'d4*2', CON:'d4*2', IQ:'d3/2', CHR:'d3/2'}, dice:9}, {miss:MISS_HUGE, melee:'17A'});
S['17A'] = {s:[iff('big', [melee({})], [note('Before each turn, a Luck roll at the level of the turn: make it and the club misses you.'), melee({akMode:'ogre'})])]};

/* ---------- 9: Trolls ---------- */
page(S, '9A', {type:'troll', name:'Troll', cls:'char', gen:{ST:40, CON:40, LK:14, DEX:12, IQ:8, CHR:5}, dice:12, fixedAdds:30, ar:5}, {miss:MISS_HUGE, dodge:['Hit and run: dodge for the first turn', '23F'], melee:'19A'});
S['23F'] = {s:[speed, sr('f2', 'SPD', '23Fc', '19A')]};
S['23Fc'] = {s:[ch('You have time for one spell or a point-blank shot.', ['Cast a spell', [flag('akRow','23F2'), to('20B')], 'magicUser'], ['Point-blank shot', '3F', 'missile'], ['Fight', '19A'])]};
S['19A'] = {s:[iff('big', [melee({})], [note('Each turn a CON roll, one level higher each turn: make it and you hit without being hit. Disabled by a Troll means dead.'), melee({akMode:'troll'}, ['1A'])])]};

/* ---------- 10: Beasts ---------- */
S['10A'] = {s:[{t:'roll', d:'1d6', q:'Roll a die for the Beast you must fight', tbl:{1:[to('11B')],2:[to('12B')],3:[to('13B')],4:[to('15D')],5:[to('16B')],6:[to('18B')]}}]};
page(S, '11B', {type:'lion', name:'Cave lion', cls:'beast', mr:80, down:8}, {miss:MISS_HUGE, melee:'19D'});
S['19D'] = {s:[ch('It covers the last 20 feet in one bound.', ['Stand and meet it head to head', '1F'], ['Dodge it while striking', '4D'])]};
S['1F'] = {s:[iff('any:ST>=50|CON>=50', [{t:'akSetFoe', down:20}, melee({}, ['1A'])], [hurt('8d6', {label:'It smashes you down', armor:true}), ...youChk('6D', ['1A'])])]};
S['6D'] = {s:[sr('f5', 'LK', '10D', '30C')]};
S['10D'] = {s:[note('Your weapon is destroyed; you draw any second weapon you carry.'), {t:'loseGear', weapon:true, keepSpare:true}, to('4D')]};
S['30C'] = {s:[note('The cave lion takes your head off.'), to('1A')]};
S['4D'] = {s:[{t:'srMargin', lvl:'f3', attr:'LK', pass:[{t:'akWeapon', label:'You strike untouched'}, to('7E')], fail:[{t:'akHurtMiss'}, {t:'akExchange'}, to('9D')]}]};
S['7E'] = {s:[iff('akDown', '34A', '4D')]};
S['9D'] = {s:[iff('disabled', '1A', [iff('akDown', '34A', '4D')])]};

page(S, '12B', {type:'snake', name:'Giant constrictor snake', cls:'beast', mr:50, down:12}, {miss:MISS_LARGE, melee:'4E', q3:'Chained to a post with fifteen feet of chain'});
S['4E'] = {s:[iff('big', '6E', [{t:'roll', d:'1d6', q:'Roll a die: the level of your Luck roll to avoid its strike', set:'akSnL'}, {t:'srFlagLv', k:'akSnL', attr:'LK', pass:[to('14C')], fail:[to('16E')]}])]};
S['6E'] = {s:[{t:'akSetFoe', down:5}, melee({}, ['1A'])]};
S['14C'] = {s:[{t:'akWeapon', label:'You dodge and strike'}, iff('akDown', '34A', '4E')]};
S['16E'] = {s:[{t:'akHurt', mr:true, armor:true, label:'It strikes you at its full rating'}, {t:'loseGear', weapon:true, keepSpare:true}, {t:'akWeapon', label:'You still hit it', bare:true},
  iff('disabled', [note('It coils round you and breaks your bones.'), to('1A')], [iff('akDown', '34A', '4E')])]};

page(S, '13B', {type:'eagle', name:'Giant eagle', cls:'beast', mr:50, down:5}, {melee:'22D'});
S['13B3'] = {s:[ch('Shooting it on the wing is as hard as shooting at extreme range.', ['Missile weapon', '24D', 'missile'], ['Close quarters', '13B4'])]};
S['22D'] = {s:[sr('f3', 'DEX', '6F', '7F')]};
S['6F'] = {s:[{t:'akWeapon', label:'You knock it out of the sky'}, iff('akDown', '34A', '22D')]};
S['7F'] = {s:[sr('f5', 'LK', '11E', '8E')]};
S['11E'] = {s:[{t:'akWeapon', label:'A glancing blow', div:3}, hurt('1d6', {label:'Its talons'}), iff('akDown', '34A', [...youChk('14D', ['9E'])])]};
S['8E'] = {s:[{t:'akHurt', mr:true, half:true, label:'It knocks you down at its full rating'}, ...youChk('10E', ['9E'])]};
S['9E'] = {s:[note('Arena guards drive the eagle off and drag you in: defeated, but alive.'), {t:'akLose'}, to('26B')]};
S['10E'] = {s:[sr('f3', 'LK', '14D', '12D')]};
S['12D'] = {s:[{t:'roll', d:'1d6', q:'Roll a die: odd the left eye, even the right', tbl:{1:[note('You have lost your left eye for good.')],3:[note('You have lost your left eye for good.')],5:[note('You have lost your left eye for good.')],2:[note('You have lost your right eye for good.')],4:[note('You have lost your right eye for good.')],6:[note('You have lost your right eye for good.')]}}, flag('oneEye', true), to('14D')]};
S['14D'] = {s:[iff('flag:akPoison', [note('The poison takes you: you cannot move.'), to('15C')], [flag('akPoison', true), note('Its talons were poisoned: you have one combat turn left to win.'), to('22D')])]};
S['15C'] = {s:[note('Paralysed, you feel the eagle land; a guard gives you the coup de grâce.'), to('1A')]};

page(S, '15D', {type:'croc', name:'Crocodile', cls:'beast', mr:30, down:7}, {miss:MISS_SMALL, melee:'25B', q3:'Chained in a flooded pit; only its head makes a target'});
S['25B'] = {s:[sr('f1', 'LK', '9F', '10F')]};
S['9F'] = {s:[ch('You spot it surfacing too soon.', ['Carry the attack to it', '11F'], ['Wait for it to attack', '17C'])]};
S['11F'] = {s:[melee({rounds:1, after:{won:[to('18E')], lost:[to('19E')], even:[to('18E')]}}, ['1A'])]};
S['17C'] = {s:[iff('armorOn', [sr('f4', 'ST', '21E', '10F')], [sr('f2', 'ST', '21E', '10F')])]};
S['21E'] = {s:[{t:'akWeapon', label:'You leap the tail and strike'}, iff('akDown', '34A', '18E')]};
S['10F'] = {s:[{t:'akHurt', mr:true, label:'Its tail strikes your legs at its full rating'}, iff('disabled', '1A', [note('A broken leg.'), to('17E')])]};
S['19E'] = {s:[note('You are knocked down and hurt.'), to('17E')]};
S['17E'] = {s:[note('Your hits are halved now that you are hurt; each turn that decides nothing costs you a die of ST.'), melee({akMode:'croc'}, ['1A'])]};
S['18E'] = {s:[melee({}, ['1A'])]};

page(S, '16B', {type:'elephant', name:'Rogue bull elephant', cls:'beast', mr:200, skin:10, down:20}, {miss:MISS_HUGE, melee:'27C'});
S['27C'] = {s:[iff('big', '28C', [speed, sr('f2', 'SPD', '28D', '25C')])]};
S['28C'] = {s:[{t:'akFoeAll', store:true}, {t:'akWeapon', label:'You meet its charge', noArmor:true, turn:true, compare:true}, iff('flag:akStop', '24E', '22B')]};
S['24E'] = {s:[{t:'akDmg', diff:true, label:'You beat its roll'}, iff('akDown', '34A', [sr('f3', 'DEX', '32A', '31A')])]};
S['22B'] = {s:[{t:'akDmg', you:true, label:'Your blow lands'}, {t:'akHurt', fromFlag:'akFoeT', label:'It stampedes over you'}, iff('CON<1', '1A', [iff('akDown', '34A', [iff('disabled', '1A', '25C')])])]};
S['28D'] = {s:[{t:'akWeapon', label:'You dodge and strike'}, iff('akDown', '34A', '29C')]};
S['29C'] = {s:[ch('It comes back more slowly, reaching with its trunk.', ['Magic or a missile: back to the start of the fight', '16B2'], ['Dodge and strike again: a level 2 Speed roll and a level 2 Luck roll', [{t:'srCount', k:'akM', rolls:[['f2','SPD'],['f2','LK']], by:{0:[to('28D')], 1:[to('16C')], 2:[to('16C')]}}]])]};
S['16C'] = {s:[iff('CON>=5000', '30E', [note('It swings you into the Arena wall.'), to('1A')])]};
S['25C'] = {s:[{t:'akHurt', mr:true, label:'Gored and trampled'}, iff('CON>5', '30E', '1A')]};
S['30E'] = {s:[note('Khara Khang stops the fight and teleports you out: no point wasting the small stuff on you. He heals you; this counted as a fight, and you must fight at least once more.'), {t:'heal'}, {t:'akDraw'}, note('Re-equip yourself with whatever you can afford.'), to('16D')]};
S['31A'] = {s:[note('Its trunk disarms you and wrenches your arm.'), {t:'loseGear', weapon:true, keepSpare:true}, hurt('2d6', {label:'Your arm'}), iff('disabled', '1A', '32A')]};
S['32A'] = {s:[melee({}, ['1A'])]};

page(S, '18B', {type:'ape', name:'Carnivorous great ape', cls:'beast', mr:100, down:10}, {miss:MISS_HUGE, melee:'29A', pre:[]});
S['18B'] = {s:[ch('A giant carnivorous ape.', ['Use bananas against it (only if your character brought some)', '1D'], ['Fight it', '18Bf'])]};
S['18Bf'] = {s:[foe({base:'18B', type:'ape', name:'Carnivorous great ape', cls:'beast', mr:100, down:10}), to('20A')]};
S['1D'] = {s:[foe({base:'18B', type:'ape', name:'Carnivorous great ape', cls:'beast', mr:100, down:10, noOdds:true}), iff('ST>=100', '17F', [iff('ST>=50', '30D', '19F')])]};
S['17F'] = {s:[note('It lets go, takes the bananas and runs back to its cage. The crowd boos, but it counts as a win.'), to('34A')]};
S['19F'] = {s:[hurt(100, {label:'It rips your arm out of its socket'}), iff('CON<1', '1A', '22E')]};
S['22E'] = {s:[note('It saunters off munching your arm. Your CON is 100 lower for good, and your ST, LK and CHR are halved for good; medicine can give back 10 CON, no more.'),
  stat('CON', 'sub', 90, {max:true}), stat('ST', 'half', 0, {perm:true}), stat('LK', 'half', 0, {perm:true}), stat('CHR', 'half', 0, {perm:true}), {t:'akLose'}, to('26B')]};
S['30D'] = {s:[note('A wrestling match: only a dagger, or 1 die + your adds. Each turn a level 5 DEX roll breaks you free.'), melee({daggerOnly:true, youSR:{lvl:'f5', attr:'DEX', to:'29A'}}, ['1A'])]};
S['29A'] = {s:[note('Each turn a Luck roll at the level of the turn; a miss costs the difference to both your CON and your armor.'), melee({akMode:'ape'}, ['1A'])]};

/* ---------- 11: Wizards ---------- */
S['11A'] = {s:[note('A Wizard or Warrior-Wizard. You never face more than one.'), {t:'roll', d:'1d6', q:'Roll a die for its level', tbl:Object.fromEntries([['5B',1],['7C',2],['9C',3],['18C',4],['30A',5],['6B',6]].map(([id,L]) => [L, [{t:'akPre', cls:'wizard', lvl:L, name:'The wizard'}, ...odds([to(id)])]]))}]};
S['5B'] = {s:[foe({base:'5B', type:'wiz1', name:'First-level wizard', cls:'wizard', lvl:1, single:true, plus:2, min:{IQ:12, DEX:12}, dice:2, keepOdds:true}), {t:'contest', you:'1d6', foe:'1d6', win:[to('4B')], lose:[to('3B')], tie:[to('5B5')]}]};
S['5B5'] = {s:[{t:'contest', you:'1d6', foe:'1d6', win:[to('4B')], lose:[to('3B')], tie:[to('5B5')]}]};
S['4B'] = {s:[ch('You may act first.', ['Cast a spell', [flag('akRow','4B2'), to('20B')], 'magicUser'], ['A missile: he is already at near range', '15F', 'missile'], ['Go in with hand strokes', '3B'])]};
S['3B'] = {s:[iff('akfoeST<5', '25D', []), note('He throws a first-level Take That You Fiend: it costs him 5 ST and you his IQ in hits.'), {t:'akWizSet', st:-5}, {t:'akWizHit', iq:true, label:'Take That You Fiend'}, ...youChk('4B', ['1B'])]};
S['25D'] = {s:[note('Out of spells, he fights one turn with his dagger (2 dice + his adds).'), {t:'akFoeWpn', d:2}, melee({rounds:1, after:{won:[to('25D2')], lost:[to('25D2')], even:[to('25D2')]}})]};
S['25D2'] = {s:[iff('akDown', '34A', [{t:'contestSum', foe:['IQ','LK','CHR'], you:['ST','CON'], foeWins:[note('Oh Go Away: you flee in disgrace, to the crowd\'s amusement.'), {t:'akLose'}, to('26B')], youWin:[to('29F')]}])]};
S['29F'] = {s:[note('Berserk, you fight until he is slain. His dagger: 2 dice, no adds.'), {t:'akFoeWpn', d:2, noAdds:true}, melee({berserk:true}, ['1A'])]};

S['7C'] = {s:[foe({base:'7C', type:'wiz2', name:'Orc warrior-wizard', cls:'wizard', lvl:2, single:true, gen:{ST:'d4+5', CON:'d4+5', LK:'d4+5', IQ:'d3+4', DEX:'d3+4', CHR:'d2'}, min:{IQ:12, DEX:12}, dice:5, ar:8, keepOdds:true}), {t:'contest', you:'1d6', foe:'1d6', win:[to('5C')], lose:[to('24C')], tie:[to('7Ct')]}]};
S['7Ct'] = {s:[{t:'contest', you:'1d6', foe:'1d6', win:[to('5C')], lose:[to('24C')], tie:[to('7Ct')]}]};
S['5C'] = {s:[ch('You get the first shot: magic or a missile only.', ['Cast a spell', [flag('akRow','5C2'), to('20B')], 'magicUser'], ['A missile', '19B', 'missile'], ['Neither', '24C'])]};
S['24C'] = {s:[iff('akWounded', [iff('akfoeST<12', [note('He tries a second-level Take That You Fiend without the 12 ST for it, and dies.'), to('34A')], [{t:'akWizSet', st:-12}, {t:'akWizHit', iq:true, mul:2, label:'Second-level Take That You Fiend'}, ...youChk([iff('akfoeST<5', [note('He passes out.'), to('34A')], '24C2')], ['1B'])])],
  [{t:'akWizSet', st:-10, say:'He throws a Whammy on his shamsheer (10 ST).'}, iff('akfoeST<=5', [note('He looks foolish and falls over: you win by default, for half the prize.'), flag('akHalf', true), to('34A')], [flag('akWham', true), to('24C2')])])]};
S['24C2'] = {s:[ch('Your move', ['Fight him normally', '3D'], ['Magic or a missile', '5C'])]};
S['3D'] = {s:[note('His dagger gets 5 dice (tripled for the first turn after a Whammy) plus his adds.'), iff('flag:akWham', [{t:'akFoeWpn', d:15}, flag('akWham', false)], [{t:'akFoeWpn', d:5}]), melee({rounds:1, after:{won:[iff('akDown', '34A', '24C')], lost:[to('3D')], even:[to('3D')]}})]};

S['9C'] = {s:[foe({base:'9C', type:'wiz3', name:'Elvish wizard', cls:'wizard', lvl:3, single:true, kin:'Elf', plus:5, dice:2, ar:7, magicArmor:true, keepOdds:true}), {t:'contest', you:'1d6', foe:'1d6', win:[to('8B')], lose:[to('22A')], tie:[to('9Ct')]}]};
S['9Ct'] = {s:[{t:'contest', you:'1d6', foe:'1d6', win:[to('8B')], lose:[to('22A')], tie:[to('9Ct')]}]};
S['8B'] = {s:[ch('You may act first.', ['Throw yourself on her mercy: she is too beautiful', '21C'], ['Cast a spell', [flag('akRow','8B2'), to('20B')], 'magicUser'], ['A missile when she is ten yards off', '15F', 'missile'], ['Neither', '22A'])]};
S['21C'] = {s:[sr('f2', 'CHR', '27A', '22A')]};
S['27A'] = {s:[stat('CHR', 'add', 3, {perm:true}), ap(1000), note('She declares you her love: you walk out arm in arm. Keep her as one of your characters (6500 AP, 22,222 gp).'), ch('Finish your contract?', ['Leave the Arena now', [end('out')]], ['Finish out your contract', '34C'])]};
S['22A'] = {s:[iff('akfoeST<20', [{t:'akWizHit', iq:true, mul:2, label:'Her second-level Take That You Fiend'}, ...youChk([], ['1B'])], []), to('22Ac')]};
S['22Ac'] = {s:[ch('Your move', ['Cast a spell', [flag('akRow','22A2'), to('20B')], 'magicUser'], ['A missile', '15F', 'missile'], ['Close to point-blank', '13D'])]};
S['13D'] = {s:[note('She fights with her elmwood staff: 2 dice + her adds.'), {t:'akFoeWpn', d:2}, melee({})]};

S['18C'] = {s:[foe({base:'18C', type:'wiz4', name:'Boron the Dwarf', cls:'wizard', lvl:4, single:true, kin:'Dwarf', dice:12, fixedAdds:15, keepOdds:true}), {t:'contest', you:'2d6', foe:'3d6', win:[to('9B')], lose:[to('17D')], tie:[to('17D')]}]};
S['9B'] = {s:[ch('You may strike first: magic or a missile.', ['Cast a spell', [flag('akRow','9B2'), to('20B')], 'magicUser'], ['Fire a missile', '13F', 'missile'], ['Draw your weapon and charge', '17D'])]};
S['13F'] = {s:[{t:'roll', d:'2d6', q:'He whirls his pickaxe before him: a 2 or a 3 gets your missile through', tbl:{2:[to('5F')],3:[to('5F')],4:[to('17D')],5:[to('17D')],6:[to('17D')],7:[to('17D')],8:[to('17D')],9:[to('17D')],10:[to('17D')],11:[to('17D')],12:[to('17D')]}}]};
S['17D'] = {s:[note('His pick goes straight through any armor. Land any hits at all and it ends.'), melee({pierce:true, rounds:1, after:{won:[to('5F')], lost:[to('17D')], even:[to('17D')]}})]};
S['5F'] = {s:[note('He sits up, healed by his glowing crown, and gives you his pickaxe.'), {t:'item', name:"Boron's pickaxe", value:0, weapon:{n:"Boron's pickaxe", d:12, a:0, magic:true, pierce:true}, note:'Strikes straight through armor; turns aside missiles unless they roll 2 or 3.'}, to('34A')]};

S['30A'] = {s:[foe({base:'30A', type:'wiz5', name:'Fifth-level mage', cls:'wizard', lvl:5, single:true, dice:2, wadds:5, ar:33, keepOdds:true}), {t:'contest', you:'2dx', foe:'4d6', win:[to('1C')], lose:[to('21B')], tie:[to('21B')]}]};
S['1C'] = {s:[ch('To strike first you need magic or a missile.', ['Cast a spell', [flag('akRow','1C1'), to('20B')], 'magicUser'], ['A missile (level 4 DEX)', [sr('f4', 'DEX', [{t:'akSetFoe', ar:33, con:30, st:70}, {t:'akMissile'}, iff('akDown', '34A', '23E')], '21B')], 'missile'], ['Neither', '21B'])]};
S['21B'] = {s:[note('He throws a Mind Pox on you: helpless, you are knocked down. The fight lasted 2 turns.'), flag('turns', 2), sr('f1', 'LK', [{t:'akLose'}, to('26B')], '1B')]};
S['23E'] = {s:[note('He throws a Rockabye at you.'), iff('sum:ST+IQ+CHR>=100', [note('You stay awake: he begs for mercy and Khara Khang turns him into a hyena.'), to('34A')], [note('You fall asleep and lose; he wins you the crowd\'s mercy.'), {t:'akLose'}, to('26B')])]};

S['6B'] = {s:[foe({base:'6B', type:'wiz6', name:'Sixth-level sorceress', cls:'wizard', lvl:6, single:true, plus:15, dice:21, ar:20, keepOdds:true}), to('6Bd')]};
S['6Bd'] = {s:[{t:'roll', d:'1d6', q:'Roll a die: a 5 or 6 and you may strike first', tbl:{1:[to('25A')],2:[to('25A')],3:[to('25A')],4:[to('25A')],5:[to('19C')],6:[to('19C')]}}]};
S['19C'] = {s:[ch('You may strike first.', ['Throw yourself on her mercy', '3C'], ['Cast a spell', [flag('akRow','19C2'), to('20B')], 'magicUser'], ['A missile', '15F', 'missile'], ['Neither', '25A'])]};
S['3C'] = {s:[note('Her heart is stone: your gesture is wasted.'), to('25A')]};
S['25A'] = {s:[note('Blasting Power: 6 dice plus her adds, and only enchanted armor takes any of it.'), {t:'akWizHit', n:'6d6', adds:true, ench:true, label:'Blasting Power'}, ...youChk([sr('f2', 'LK', '21D', [note('You are blinded.'), to('1B')])], ['1B'])]};
S['21D'] = {s:[{t:'akWizSet', st:-5}, {t:'akAddFlag', k:'akDexPen', from:'akLastHit'}, iff('akfoeST<=5', '34A', [iff('akfoeST>=6', [note('She skips away and readies another blast; your missile DEX is lower by the hits you just took.'), to('6Bd')], '34A')])]};

/* after your missile, the wizard's own turn */
Object.assign(S, {'5B4':{s:[to('3B')]}, '7C4':{s:[to('24C')]}, '9C4':{s:[to('22A')]}, '18C4':{s:[to('17D')]}, '30A4':{s:[to('21B')]}, '6B4':{s:[to('25A')]}});

/* ---------- 12: Monsters ---------- */
S['12A'] = {s:[note('A monster: reduce it to a tenth of its rating and the fight is stopped. If your ST or CON drops to 5 or less it devours you.'), {t:'akPre', cls:'monster', name:'The monster'}, ...odds([to('12Ar')])]};
S['12Ar'] = {s:[note('If you have beaten this kind of monster before, the city wizards have doubled it.'), {t:'roll', d:'1d6', q:'Roll a die for the monster', tbl:{1:[to('2D')],2:[to('4C')],3:[to('10B')],4:[to('10C')],5:[to('11D')],6:[to('16D')]}}]};
page(S, '2D', {type:'spider', name:'Giant spider', cls:'monster', mr:50, down:5}, {miss:MISS_LARGE, melee:'22G', keep:true});
S['22G'] = {s:[melee({rounds:1, after:{won:[iff('akDown', '34A', '19G')], lost:[to('24A')], even:[to('22G')]}}, ['24A'])]};
S['19G'] = {s:[ch('What armor are you wearing?', ['A complete set of metal armor', [sr('f2', 'LK', '7B', '25E')], 'armorOn'], ['A complete set of leather or silken armor', [sr('f3', 'LK', '7B', '25E')], 'armorOn'], ['No armor, or only partial armor', [sr('f4', 'LK', '7B', '25E')]])]};
S['7B'] = {s:[note('It could not get its venom into you.'), to('22G')]};
S['25E'] = {s:[{t:'akConSave'}, {t:'roll', d:'1d6', q:'Its venom is in you: roll a die and add 5 for the CON you lose at the end of each combat turn', set:'akVen'}, to('27G')]};
S['27G'] = {s:[melee({poisonFlag:'akVen', poisonAdd:5, win:[{t:'akConBack'}, to('34A')]}, ['24A'])]};
S['24A'] = {s:[iff('disabled', [iff('akSpare>=101', [{t:'akPay', n:100}, note('The spider master rescues you from his pet for 100 gp.'), {t:'akLose'}, to('26B')], [note('Wrapped in silk for later.'), to('1A')])], '22G')]};

S['4C'] = {s:[foe({base:'4C', type:'balrog', name:'Balrog', cls:'monster', mr:500, down:50, enchanted:true, keepOdds:true}), iff('akOddsSet', '4C2', '20A')]};
S['4C2'] = {s:[ch('"I will even give you first blow!"', ['Rush in and take the first blow', '30B'], ['Cast a spell', [flag('akRow','4C2'), to('20B')], 'magicUser'], ['A missile (it will not dodge)', '3E', 'missile'], ['Close combat', '28E'])]};
S['30B'] = {s:[iff('enchWpn', '32C', '33A')]};
S['3E'] = {s:[iff('enchWpn', '6G', '33A')]};
S['6G'] = {s:[{t:'akMissile'}, iff('akDown', '34A', '28E')]};
S['32C'] = {s:[{t:'akWeapon', label:'It laughs as you strike'}, iff('akDown', '34A', '15E')]};
S['33A'] = {s:[note('Non-magical weapons do nothing: a magic flame does 100 hits and destroys every non-magical weapon you have.'), hurt(100), {t:'loseMundane'}, ...youChk([iff('weapon', '28E', '29D')], ['1B'])]};
S['28E'] = {s:[melee({rounds:1, after:{won:[to('3Eh')], lost:[to('31C')], even:[to('28E')]}}, ['1A'])]};
S['3Eh'] = {s:[iff('enchWpn', [iff('akDown', '34A', '28E')], '33A')]};
S['31C'] = {s:[...youChk('32B', ['1B'])]};
S['32B'] = {s:[iff('enchWpn', [ch('Your weapon is magical.', ['Fight on', '28E'], ['Run away', '29D'])], '33A')]};
S['15E'] = {s:[note('Its flame whip: 51 dice + 250. If the magic wears off your weapon, it breaks.'), melee({magicEnd:'break'}, ['1A'])]};
S['29D'] = {s:[note('Its whip catches you as you run: a black spot on the sand.'), to('1A')]};

S['10B'] = {s:[foe({base:'10B', type:'manticore', name:'Manticore', cls:'monster', mr:250, down:25, keepOdds:true}), iff('akOddsSet', '10B2', '20A')]};
S['10B2'] = {s:[magicPart('10B', '10B3')]};
S['10B3'] = {s:[ch('It bounds toward you.', ...missOpts(MISS_LARGE), ['Close combat', '29B'])]};
S['10B4'] = {s:[to('29B')]};
S['29B'] = {s:[iff('plate', [sr('f1', 'LK|DEX', '33B', '34B')], [iff('armorMail', [sr('f2', 'LK|DEX', '33B', '34B')], [iff('armorOn', [sr('f3', 'LK|DEX', '33B', '34B')], [sr('f5', 'LK|DEX', '33B', '34B')])])])]};
S['34B'] = {s:[hurt(200, {label:'Its sting'}), flag('akSting', true), iff('CON<1', '1A', '33B')]};
S['33B'] = {s:[iff('flag:akSting', [hurt(100, {label:'The venom'}), iff('CON<1', '1A', [])], []), melee({rounds:1, after:{won:[to('32D')], lost:[to('29B')], even:[to('29B')]}}, ['1A'])]};
S['32D'] = {s:[iff('akDown', [note('Arena wizards save you from the venom.'), flag('akSting', false), to('34A')], [iff('akDealt>50', '31D', '29B')])]};
S['31D'] = {s:[note('You cut off its stinger.'), flag('akSting', false), melee({}, ['1A'])]};

S['10C'] = {s:[foe({base:'10C', type:'unicorn', name:'Unicorn', cls:'monster', mr:200, down:20, keepOdds:true}), iff('human', '24B', [iff('akOddsSet', '10C2', '20A')])]};
S['24B'] = {s:[ch('Think about your hero\'s past.', ['Not a virgin', [iff('akOddsSet', '10C2', '20A')]], ['Certainly a virgin', '5E'], ['Not sure: a level 1 Charisma roll', [sr('f1', 'CHR', [iff('akOddsSet', '10C2', '20A')], '5E')]])]};
S['5E'] = {s:[ch('The Unicorn will not fight you; it nuzzles you.', ['Attack it anyway', '26C'], ['Refuse to attack it', '33C'])]};
S['26C'] = {s:[stat('CHR', 'sub', 5, {perm:true}), stat('LK', 'set', 7, {perm:true}), note('Your Luck stays at 7 until you spare or save another Unicorn.'), to('34A')]};
S['33C'] = {s:[stat('CHR', 'add', 20, {perm:true}), stat('LK', 'add', 7, {perm:true}), {t:'perk', k:'unicorn', name:'Unicorn (MR 200)', note:'Comes at your command outside the Arena while you stay a virgin.'}, to('34A')]};
S['10C2'] = {s:[magicPart('10C', '10C3')]};
S['10C3'] = {s:[ch('It gallops toward you.', ...missOpts(MISS_LARGE), ['Close combat', '32E'])]};
S['10C4'] = {s:[to('32E')]};
S['32E'] = {s:[ch('The Unicorn is charging.', ['Stand your ground', '33E'], ['Dodge and strike', '31E'])]};
S['31E'] = {s:[sr('f3', 'DEX', '13C', '29E')]};
S['13C'] = {s:[{t:'akWeapon', label:'You dodge and strike'}, iff('akDown', '34A', '32E')]};
S['29E'] = {s:[note('Transfixed on its horn, through the heart.'), to('1A')]};
S['33E'] = {s:[melee({}, ['1A'])]};

S['11D'] = {s:[foe({base:'11D', type:'werewolf', name:'Werewolf', cls:'monster', mr:150, down:15, enchanted:true, silverOK:true, keepOdds:true}), iff('akOddsSet', '11D2', '20A')]};
S['11D2'] = {s:[magicPart('11D', '11D3')]};
S['11D3'] = {s:[ch('It lopes toward you.', ['Shoot at it (level 4 DEX)', [sr('f4', 'DEX', '27E', '5D')], 'missile'], ['Close quarters', '1G'])]};
S['11D4'] = {s:[to('1G')]};
S['27E'] = {s:[iff('missEnch', [{t:'akMissile'}, iff('akDown', '34A', '31F')], [note('It bounces off.'), to('5D')])]};
S['5D'] = {s:[{t:'akHurt', mr:true, label:'It is upon you at its full rating'}, iff('disabled', '1A', '1G')]};
S['1G'] = {s:[iff('weapon', [iff('silverWpn', '31F', '2E')], [note('Unarmed, your throat is torn out.'), to('1A')])]};
S['2E'] = {s:[note('Your weapon breaks on it.'), {t:'loseGear', weapon:true}, to('5D')]};
S['31F'] = {s:[note('If your weapon loses its magic, the fight here ends.'), melee({magicEnd:'2E'}, ['1A'])]};

S['16D'] = {s:[foe({base:'16D', type:'shoggoth', name:'Shoggoth', cls:'monster', mr:1000, down:100, enchanted:true, keepOdds:true}), iff('akOddsSet', '16D2', '20A')]};
S['16D2'] = {s:[magicPart('16D', '16D3')]};
S['16D3'] = {s:[ch('It shambles toward you.', ['A missile (level 2 DEX)', [sr('f2', 'DEX', '8C', '16D4')], 'missile'], ['Close quarters', '16D4'])]};
S['16D4'] = {s:[sr('f5', 'IQ', '2B', '32F')]};
S['2B'] = {s:[sr('f3', 'IQ', '34D', '4F')]};
S['34D'] = {s:[note('You play your piccolo: the Shoggoth dances, the Arena is in stitches, and you are declared the victor.'), to('34A')]};
S['4F'] = {s:[note('You never learned the piccolo.'), to('26A')]};
S['8C'] = {s:[iff('enchWpn', [{t:'akWeapon', label:'Your enchanted weapon bites'}, iff('akDown', '34A', '26A')], [iff('huge', '33F', '26A')])]};
S['32F'] = {s:[iff('enchWpn', '8C', [note('Your weapon shatters on it.'), {t:'loseGear', weapon:true}, iff('huge', '33F', '26A')])]};
S['26A'] = {s:[iff('huge', '33F', '2F')]};
S['2F'] = {s:[note('STOMP.'), to('1A')]};
S['33F'] = {s:[iff('ST>500', '31B', [note('It squeezes you to pulp.'), to('1A')])]};
S['31B'] = {s:[note('You win two falls out of three.'), to('34A')]};
S['33D'] = {s:[ch('Very little magic touches a child of the Elder Gods.', ['You cast Take That You Fiend', '31G', 'flag:akTT'], ['Your weapon or armor is enchanted: fight', '32F'], ['A Protective Pentagram: ten minutes to think', '16D2'])]};
S['31G'] = {s:[iff('flag:akTT>900', [note('It falls with a thump that shakes the walls.'), to('34A')], '26A')]};

/* missile shots: your aim (lowered after the sorceress's blast), weapons that always hit, bows you are too weak to draw */
const MISSILE_SECS = ['3F','6C','7D','8Ds','14B','17B','18D','18Fs','19B','15F','22F','24Ds'];
function aimAll(){ for(const id of MISSILE_SECS){ const st = S[id].s[0]; st.attr = 'MDEX';
  S[id].s = [iff('missWeak', [note('You lack the Strength to draw it: the shot goes nowhere.'), ...st.fail], [iff('missSure', [note('It never misses.'), ...st.pass], [st])])]; } }

/* ---------- 20B: magic in the Arena ---------- */
S['20B'] = {s:[{t:'custom', fn:'akMagic'}]};
S['27D'] = {s:[iff('akDown', '34A', [{t:'akWizNext'}])]};

/* ---------- shared missile paragraphs (levels multiplied by the number of foes) ---------- */
const missHit = (again) => [{t:'akMissile'}, iff('akDown', '34A', again)];
const missMissed = (back) => [{t:'akFoeAll'}, ...youChk(back, [dis()])];
/* huge targets */
S['3F'] = {s:[sr('f1', 'DEX', [...missHit([iff('akSingle', [ret(2)], [ret(4)])])], [...missMissed([ret(4)])])]};
S['6C'] = {s:[sr('f2', 'DEX', [...missHit([ret(4)])], [ret(4)])]};
S['7D'] = {s:[sr('f3', 'DEX', [...missHit([ch('It still lives.', ['Shoot again (point-blank)', '3F', 'akSingle'], ['Another weapon', [ret(4)]])])], [ch('A miss.', ['Shoot again', '3F', 'akSingle'], ['Another weapon', [ret(4)]])])]};
S['8D'] = {s:[ch('Can your weapon really reach more than 100 yards?', ['Yes: shoot', '8Ds'], ['No', '7D'])]};
S['8Ds'] = {s:[sr('f4', 'DEX', [...missHit([ch('It still lives.', ['Shoot again', '3F', 'akSingle'], ['Another weapon', [ret(4)]])])], [ch('A miss.', ['Try another shot', '6C', 'akSingle'], ['Another weapon', [ret(4)]])])]};
/* small targets */
S['14B'] = {s:[sr('f3', 'DEX', [...missHit([ret(4)])], [...missMissed([ret(4)])])]};
S['17B'] = {s:[sr('f6', 'DEX', [...missHit([ret(4)])], [ret(4)])]};
S['18D'] = {s:[sr('f9', 'DEX', [...missHit([ch('It still lives.', ['Shoot again', '14B', 'akSingle'], ['Another weapon', [ret(4)]])])], [ch('A miss.', ['Shoot again', '14B', 'akSingle'], ['Another weapon', [ret(4)]])])]};
S['18F'] = {s:[ch('Can your weapon really reach more than 100 yards?', ['Yes: shoot', '18Fs'], ['No', '18D'])]};
S['18Fs'] = {s:[sr('f12', 'DEX', [ap(250), note('One of the most amazing shots ever seen in the Arena: +250 AP.'), ...missHit([ch('It still lives and closes fast.', ['Shoot again', '14B', 'akSingle'], ['Another weapon', [ret(4)]])])], [ch('A miss.', ['Try another shot', '17B', 'akSingle'], ['Another weapon', [ret(4)]])])]};
/* large targets */
S['19B'] = {s:[sr('f2', 'DEX', [...missHit([ret(4)])], [...missMissed([ret(4)])])]};
S['15F'] = {s:[sr('f4', 'DEX', [...missHit([ret(4)])], [ret(4)])]};
S['22F'] = {s:[sr('f6', 'DEX', [...missHit([ch('It still lives.', ['Shoot again', '19B', 'akSingle'], ['Another weapon', [ret(4)]])])], [ch('A miss.', ['Shoot again', '19B', 'akSingle'], ['Another weapon', [ret(4)]])])]};
S['24D'] = {s:[ch('Can your weapon really reach more than 100 yards?', ['Yes: shoot', '24Ds'], ['No', '22F'])]};
S['24Ds'] = {s:[sr('f8', 'DEX', [...missHit([ch('It still lives.', ['Shoot again', '19B', 'akSingle'], ['Another weapon', [ret(4)]])])], [ch('A miss.', ['Try another shot', '19B', 'akSingle'], ['Another weapon', [ret(4)]])])]};

/* the spell codes and the Spell Resolution Matrix (20B2): ! full effect, ? no effect, % rebounds, @ tacky, !! the wall, 1-n a die */
const MATRIX_COLS = ['TT','VB','DD','WH','BP','FP','PP','MP','WA','ZA','SU','ZP','ME','D9','HB','OT'];
const rows = `1C1 ! ! ! ! ! ! ! 1-4 ? ! 1-3 ! 1-4 1-4 @ ?
2A2 ! ! ! ! ! ! ! 1-5 ? ! 1-5 ! 1-5 @ @ ?
2D2 ! ! ! ! ! ! ! ? ? ! 1-4 ! 1-4 @ @ ?
3A2 ! ! ! ! ! ! ! ! ? ! 1-5 ! 1-5 @ @ ?
4A2 ! ! ! ! ! ! ! ! ? ! 1-5 ! 1-5 @ @ ?
4B2 ! ! ! ! ! ! ! 1-5 ? ! 1-2 ! 1-3 @ @ ?
4C2 ! ! ! ! % ! ! 1-2 ? ! ? ! 1-4 1-3 ! ?
5A2 ! ! ! ! ! ! ! 1-5 ? ! 1-5 ! 1-4 @ @ ?
5C2 ! ! ! ! ! ! ! 1-3 ? ! 1-5 ! 1-5 @ @ ?
6A2 ! ! ! ! ! ! ! 1-5 ? ! 1-5 ! 1-5 @ @ ?
7A2 ! ! ! ! ! ! ! 1-3 ? ! 1-5 ! 1-5 @ @ ?
8A2 ! ! ! ! ! ! ! 1-3 ? ! 1-5 ! 1-4 ! @ ?
8B2 ! ! ! ! ! ! ? 1-2 ? ! 1-3 ! 1-3 1-3 1-3 ?
9A2 ! ! ! ! ! ? ! 1-3 ? ! 1-4 ! 1-4 1-3 1-3 ?
9B2 ! ! ! ! % % ? % ? ! 1-2 ! ? ? ? ?
10B2 ! ! ! ! ! ! ! ? ? ! 1-4 ! 1-4 1-4 1-3 ?
10C2 % ! ! ! ? ? ! ? ? ! 1-4 ! ? % % ?
11B2 ! ! ! ! ! ! ! ? ? ! 1-4 ! ? ? 1-4 ?
11D2 ! ! ! ! % % ! ? ? ! 1-4 ! 1-4 1-3 1-2 ?
12B2 ! ! ! ! ! ! ! ? ? ! 1-5 ! 1-2 1-2 1-4 ?
13B2 1-3 ! ! ! 1-3 1-3 ! ? ? ! ? ! ? @ @ ?
15D2 ! ! ! ! 1-5 1-5 ! ? ? ! 1-5 ! ? @ @ ?
16B2 1-5 ! ! ! 1-5 1-5 ! ? !! ! 1-5 ! 1-4 1-2 ! ?
16D2 ! ! ? ! ? ? ! ? ? ! ? ! ? ? ? ?
18B2 ! ! ! ! ! ! ! 1-4 ? ! 1-4 ! 1-4 1-3 1-2 ?
19C2 % ! ! ! ! ! ! 1-3 ? ! ? ! 1-4 1-3 @ ?
22A2 ! ! ! ! ! ! ! 1-2 ? ! 1-3 ! 1-3 1-3 1-3 ?
23B2 ! ! ! ! ! ! ! 1-5 ? ! 1-5 ! 1-5 @ @ ?
23C2 ! ! ! ! ! ! ! 1-5 ? ! 1-5 ! 1-5 @ @ ?
23D2 ! ! ! ! ! ! ! 1-5 ? ! 1-5 ! 1-5 @ @ ?
23F2 ! ! ! ! ! ! ! 1-3 ? ! 1-4 ! 1-4 1-3 1-3 ?`;
const MATRIX = {}; for(const line of rows.split('\n')){ const [k, ...v] = line.trim().split(/\s+/); MATRIX[k] = v; }
/* parts of the book that send you to 20B use the nearest matrix row */
Object.assign(MATRIX, {'11B2':MATRIX['11B2'], '15D2':MATRIX['15D2']});
const SPELLCODES = {TT:'Take That You Fiend!', VB:'Vorpal Blade', DD:'Double Double', WH:'Whammy', BP:'Blasting Power', FP:'Freeze Please', PP:'Protective Pentagram', MP:'Mind Pox', WA:'Any Wall spell', ZA:'Zappathingum', SU:'Summoning', ZP:'Zapparmor', ME:'Medusa', D9:'Death Spell #9', HB:'Hellbomb Burst', OT:'Any other spell'};

/* the Table of Enchanted Prize Weapons (each is given once, overall) */
const PRIZES = [
  {name:"Egil's Bow", w:{d:30, a:0, sure:true, minST:16}, note:'Hits automatically for 30 dice. ST 16 to string, 13 to pull; without it you always miss.'},
  {name:'The Bronze Bodkin', w:{d:66, a:0}, note:'66 dice. No berserkers; cannot be enchanted or poisoned.'},
  {name:'Gold Armband', note:'Weighs 10. The wearer is immune to Hellbomb Bursts.', k:'armband'},
  {name:'The Dagger of Speed', w:{d:1, a:0, k:'dagger', twoTurns:true}, note:'Twice your normal speed; two combat turns to your foe\'s one. Only 1 die.'},
  {name:'Deth', w:{d:21, a:0, minST:9}, note:'A great sword seven feet long: 21 dice. Any ST of 9 or more.'},
  {name:'Hellslice', w:{d:42, a:0, always:true}, note:'A falchion with a demon in the blade: 42 dice, counted against your foe even when you take hits.'},
  {name:"Finnegan's Flail", w:{d:9, a:12, later:{d:3, a:4}, minST:20, minDEX:15}, note:'9 dice + 12 on the first turn of a fight, 3 dice + 4 after. ST 20, DEX 15.'},
  {name:'The Heavy Flail', w:{d:36, a:0, stPerTurn:'level'}, note:'36 dice; costs your level in ST each turn you use it.'},
  {name:'The Frog Axe', w:{d:6, a:0}, note:'6 dice. Hop up to 50 feet once a turn, but not hit and hop in the same turn.'},
  {name:'Nevermiss', w:{d:5, a:0, missile:true, sure:true}, note:'A crossbow that teleports its bolts up to 100 yards: 5 dice of hits every time.'},
  {name:'12 Silver-Tipped Arrows', note:'Each strikes for 33 dice when shot from any bow, if the shot hits.', k:'silverArrows'},
  {name:'Levity', w:{d:3, a:0, missile:true}, note:'A 3-dice crossbow. Its bearer walks an inch above the ground and can fly up to 100 yards up.'},
  {name:'Trollbow', w:{d:42, a:0, missile:true, minST:45}, note:'A triple-sized arbalest: 42 dice if it hits. ST 45 to recock by hand.'},
  {name:'The Little Silver Thunderstick', v:3000, w:{d:8, a:25, missile:true}, note:'A wheel-lock pistol, 100 shots, accurate to 50 yards: 8 dice + 25. Worth 3000 gp.'},
  {name:'Daggered Boots', w:{d:4, a:0, extra:true}, note:'Kicks of 4 dice in all each combat turn.'},
  {name:'Cross Kris', w:{d:9, a:0}, note:'A short sword of meteoric iron, 9 dice. Protects you from all spells of 3rd level and lower.'},
  {name:'The Great Sword Carrot', w:{d:8, a:0}, note:'8 dice; whatever takes hits from it becomes a harmless bunny (MR 1) under a 9th-level curse.'},
  {name:'A Bottle of Warrior Juice', v:2000, note:'A warrior who drinks it doubles ST and CON; a rogue or magic user loses magic. A second dose is fatal. Worth 2000 gp.', k:'warriorJuice'},
  {name:'Hardpull the Longbow', w:{d:0, a:0, missile:true, minST:48}, note:'ST 48 to draw; one die of damage for each ST point used. Good to a mile, if you can see it.'},
  {name:'The Long Golden Thunderstick', v:7000, w:{d:12, a:40, missile:true}, note:'A flintlock musket, 100 rounds, accurate to 200 yards: 12 dice + 40. Worth 7000 gp.'}
];

aimAll();

window.BOOKS.ak = {
  id:'tt:12', title:'Arena of Khazan', sys:'tt', S, start:'start',
  rules:{ed:'5', noWM:true},
  MATRIX, MATRIX_COLS, SPELLCODES, PRIZES,
  /* Protective Pentagram: back to the second part of the paragraph that sent you */
  akPP:{'1C1':'1C', '4B2':'4B', '5C2':'5C', '8B2':'8B', '9B2':'9B', '19C2':'19C', '22A2':'22Ac', '23B2':'23B2', '23C2':'23C', '23D2':'23D', '23F2':'23Fc'},
  sectionLabel: id => id==='start' ? 'Before the fight' : id.replace(/(\d+[A-G])(\d)$/, '$1 part $2').replace(/[a-z]+$/, ''),
  pdfPage: id => { const n = parseInt(id, 10); return isNaN(n) ? 4 : n + 4; },
  pdfPages:[38]
};
})();
