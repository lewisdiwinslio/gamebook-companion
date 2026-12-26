/* Stephen Hand, Moonrunner (Fighting Fantasy 48, Puffin, 1992). Sections 1 to 400.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js in Fighting Fantasy mode. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.flat(9).map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why, o) => Object.assign({t:'lk', n, why}, o||{}), sk = (n, why, o) => Object.assign({t:'sk', n, why}, o||{});
const gold = (n, q) => ({t:'gold', n, q});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const fn = (f, o) => Object.assign({t:'fn'}, o||{}, {f});
const K = (f, o) => fn(f, o);
const luck = (y, n, q) => fn('lkT', {y:A(y), n:A(n), q});
const SK = (y, n, q, mod) => fn('skT', {y:A(y), n:A(n), q, mod:mod||0});
const SK2 = (y, n, q, add) => fn('skLt', {y:A(y), n:A(n), q, add:add||0});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight0 = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','loseRowTo','winRowTo','lowFoeTo','noLossTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); if(f.winBy) f.winBy.late = A(f.winBy.late); return f; };
const fight = (foes, o) => fight0(foes, o);
const end = (k, x) => ({t:'end', k, x});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const num = v => +v || 0;
const roll = (d, tbl, q) => ({t:'roll', d, q, tbl:tbl.map(([a, b, s]) => [a, b, A(s)])});
const R6 = (tbl, q) => roll('1d6', tbl, q);
const prov = n => ({t:'prov', n});
const stDieS = (why, plus) => ({t:'stD', d:'1d6' + (plus ? '+' + plus : ''), why});
const callTo = n => ({t:'call', to:String(n)}), ret = {t:'ret'};
const hasI = (c, n) => inv(c).includes(n);
const cnt = (c, n) => inv(c).filter(x => x === n).length;
const dz = (k, d, q) => ({t:'dice', d, k, q});
const LK = (y, n, q) => ({t:'luck', q, y:A(y), n:A(n)});
const SKT = (y, n, q, mod) => ({t:'skill', q, y:A(y), n:A(n), mod:mod || 0});
const RET = {t:'ret'};
const SKL = {sAcro:'Acrobatics', sClimb:'Climb', sCombat:'Combat', sCon:'Con', sDisg:'Disguise', sLock:'Lock Picking', sSleight:'Sleight of Hand', sSneak:'Sneak', sTrack:'Tracking'};
const SKD = {sAcro:'balance and feats most people would find impossible', sClimb:'climb almost any surface', sCombat:'against several foes at once, wound every one whose Attack Strength is lower than yours', sCon:'talk your way to what you want', sDisg:'pass almost anywhere unnoticed', sLock:'open almost any lock', sSleight:'tricks, picking pockets and slipping bonds or thin gaps', sSneak:'hide and move unheard and unseen', sTrack:'follow a trail in city or wild'};
const SKK = Object.keys(SKL);
def(1, ch('A knife flies through the open window into Bennet’s back.', ['Try to help Bennet', 12], ['Go round the desk to his drawer for the gold and the letter', 33], ['Rush over to the window', 80]));
def(2, {t:'pay', n:1}, ch('‘You can ’ave it fer five shinies.’', ['Buy the bottle', [{t:'pay', n:5}, to(205)], 'gold>=5'], ['You can’t or won’t pay', 44]));
def(3, iff('f:sDisg', [note('You have the Disguise Special Skill.'), to(291)], [note('You do not have the Disguise Special Skill.'), to(339)]));
def(4, fight(foe('Conrad, the Maniac Guard', 10, 12), {win:293}));
def(5, iff('f:sCombat', [note('You have the Combat Special Skill.'), to(155)], [note('You do not have the Combat Special Skill.'), to(236)]));
def(6, ch('The water keeps rising.', ['Keep waiting', 170], ['Climb up the rungs', 140], ['Reach for the beam', 391]));
def(7, item('Inmate’s Locket'), ch('You could free the inmates by leaving this door open.', ['Leave it open: free the inmates', [flag('freed')]], ['Leave them', []]), K('hall'));
def(8, end('dead', 'The Jai-Hulud are waiting for you at the Last Octopus.'));
def(9, iff('f:sSneak', [note('You have the Sneak Special Skill.'), to(398)], LK(398, 46, 'The last few steps: Test your Luck')));
def(10, ch('The crowd jostles at the Chamber of Horrors.', ['Sneak in without paying', 341], ['Pay 3 Gold Pieces and wait your turn', [{t:'pay', n:3}, to(130)], 'gold>=3'], ['Give up on the place', [K('back', {n:1})]]));
def(11, K('rob11'), iff('f:sTrack', [note('You have the Tracking Special Skill.'), to(85)], [K('back', {n:1})]));
def(12, flag('lugosh'), note('The knife comes from the forge of Alcham Lugosh in Priestsgate: the guide offers his forge (64) where you may call on him.'), ch('Bennet is beyond help.', ['Examine his drawer', 149], ['Go over to the window', 80]));
def(13, ch('Eviron cares only for her trade.', ['Choose another topic', 387], ['Join the gambling game', 70, '!seen:70'], ['Go and stand by yourself', 361]));
def(14, {t:'num', q:'How many Gold Pieces will you offer the Provosts?', k:'bribe', min:1, max:99, btn:'Offer them', simAns:14}, K('bribe14'));
def(15, {t:'stD', d:'1d6', q:'The Predator’s wrist blades: one die', why:'the wrist blades'}, LK(138, 182, 'It reaches for you: Test your Luck'));
def(16, ch('Conrad, the Maniac Guard, climbs the ladder after you.', ['Stand and fight', 350], ['Flee', 165], ['Think of another way to defeat him', 308]));
def(17, LK(45, 368, 'Squeaking above your head: Test your Luck'));
def(18, flag('warden'), note('You are disguised as a warden.'), K('hall'));
def(19, ch('A hundred horsemen are coming round the hill.', ['Dive into a sludge pit', 164], ['Hide behind the rocks on the hillside', 215], ['Wait by the roadside', 280]));
def(20, end('dead', 'The corrosive mist melts you.'));
def(21, K('fog21'));
def(22, iff('f:sAcro', [note('You have the Acrobatics Special Skill.'), to(322)], [ch('Argolis means to crush you.', ['Stand and fight', 66], ['Bind her with the chain again', 254], ['Flee', 81])]));
def(23, ch('‘Give us a shiny.’', ['Give her a Gold Piece', 2, 'gold>=1'], ['Refuse', 44]));
def(24, note('The Cross wards off his bewitchment.'), fight(foe('Baron Milescu', 9, 15), {win:iff('has:Stake', 352, 312)}));
def(25, lk(1, 'the temple is cleansed'), ch('The temple is safe now.', ['Search the temple', 125], ['Go back to the Last Octopus', iff('f:wCainam', 251, 277)]));
def(26, fight([foe('First Provost', 8, 7), foe('Second Provost', 7, 6)], {mode:'all', win:110}));
def(27, end('dead', 'The masonry crushes you.'));
def(28, ch('You reach the gates of Meinster Cemetery with time to spare.', ['Disguise yourself as a Vampire', 364, ['has:Vampire costume', 'f:sDisg']], ['Wait for the bodysnatchers', 38]));
def(29, ch('Zombies rebuild the Tower of Inquisition.', ['Disguise yourself as an Orc rogue', 349, ['has:Orc rogue costume', 'f:sDisg']], ['Use the Disguise Special Skill', 298, 'f:sDisg'], ['Use the Sneak Special Skill', 59, 'f:sSneak'], ['You have neither', 153, ['!f:sDisg', '!f:sSneak']]));
def(30, iff('f:wRennur', [note('‘Rennur’ is on your Adventure Sheet.'), to(147)], [K('st2d', {y:169, n:147, q:'Gruul’s dizziness: two dice against your Stamina'})]));
def(31, st(-2, 'the mask'), flag('curse'), note('Belthegor’s Curse: whenever you meet the option to fight, you must Test your Luck; if Unlucky, you must fight.'), K('back', {n:3}));
def(32, ch('‘Whom serve, prying eye?’', ['The City Guard', 225], ['The Cabal of the Werewolf', 133], ['No one', 271]));
def(33, iff('f:sLock', [note('You have the Lock Picking Special Skill.'), to(189)], [note('You do not have the Lock Picking Special Skill.'), to(55)]));
def(34, ch('‘Let us seal your allegiance with a handshake.’', ['Take his hand', 185], ['Politely decline', 250]));
def(35, ch('Gruul and the cage of rats.', ['Surrender to Gruul', 234], ['Tell him you would rather die', 118]));
def(36, end('dead', 'Crabb has poisoned you.'));
def(37, K('bribe37'));
def(38, ch('‘We need rest.’', ['Pick up a spade and help', 98], ['Wait until they get their strength back', 202]));
def(39, K('axe39'), prov(1), item('Rosy Chalice leaflet'), note('A meal of Provisions and a leaflet of the Eternal Fraternity of the Rosy Chalice, which mentions the Last Octopus.'), ch('The portcullis still bars the exit.', ['Go down into the cellar', 389], ['Go up to the loft', 201]));
def(40, st(-2, 'the sword sphere'), ch('The shield crystal protects the sword.', ['Hit the lock', 306], ['Hit the shield', 366]));
def(41, ch('You have the assassin under watch.', ['Call out to him to stop', 236], ['Rush forward and attack him', 5], ['Keep your distance and follow him', 195]));
def(42, ch('‘Drink!’', ['Drink', 63], ['Refuse', 333]));
def(43, lk(1, 'the lightning'), ch('The Predator is destroyed.', ['Go to the Shrine of Belthegor', 248, '!seen:248'], ['Go on', [K('back', {n:3})], 'seen:248']));
def(44, flag('octOpen'), note('You may come back to the Last Octopus later.'), ch('The beggarwoman is the Shocker’s latest victim; something flees down an alley.', ['Give chase', 357], ['Go on to Craven Asylum', 393, '!seen:393'], ['Go on to Malt Lane', 207, '!seen:207'], ['Go on to Lugosh’s forge in Priestsgate', 64, ['f:lugosh', '!seen:64']], ['Go on to Weathern Mill', 93, ['f:mill', '!seen:93']]));
def(45, ch('A large bat flies towards the open door.', ['Attack it', 347], ['Let it be', 255]));
def(46, K('loseSk'), to(87));
def(47, end('dead', 'The Troll wardens carry you to the laboratory.'));
def(48, end('dead', 'The plague kills you.'));
def(49, drop('Blood of Baron Milescu'), note('The phial of the Baron’s blood is broken.'), iff('has:Silver Cross', [note('You have a Silver Cross.'), to(24)], [note('You have no Silver Cross.'), to(136)]));
def(50, ch('The skull cries out: ‘The shroud!’', ['Rejoin the party and offer to buy the shroud', 78], ['Flee before the doorman sees you', iff('f:wCainam', 295, [K('back', {n:1})])]));
def(51, lk(1, 'your deceit'), flag('wEsproc'), note('Write down ‘Esproc’.'), ch('Fire fills the hall; a strongbox stands in an office.', ['Look at the strongbox', 84], ['Run for the exit', 383]));
def(52, ch('Cries of murder from a nearby street.', ['Go and see', 86], ['Keep watching the tavern', 253]));
def(53, K('back', {n:3}));
def(54, item('Trephen Jewel'), note('The Trephen Jewel: at any time except in a battle, Test your Luck: Lucky, 2 Stamina; Unlucky, it disappears.'), note('The map marks Penkhull: the Secret Chiefs.'), to(369));
def(55, ch('The drawer will not open.', ['Break it open with your sword', 319], ['Go and help Bennet', 12], ['Make for the open window', 80]));
def(56, ch('You pick the lock and leave the room of skeletons.', ['The east door', 141, '!seen:141'], ['The west door', 17, '!seen:17']));
def(57, K('words57'));
def(58, iff('f:warden', [note('You are disguised as a warden.'), to(318)], [note('You are not disguised.'), to(348)]));
def(59, LK(103, 153, 'Sneak towards the tower: Test your Luck'));
def(60, LK(143, 20, 'Into the fumes: Test your Luck'));
def(61, ch('Hogg offers you his pint of Steadman’s Dark Horse.', ['Drink it', 11], ['Politely decline', 390]));
def(62, drop('Alchemical Sphere'), lk(1, 'a narrow escape'), ch('The Predator is destroyed.', ['Go to the Shrine of Belthegor', 248, '!seen:248'], ['Go on', [K('back', {n:3})], 'seen:248']));
def(63, ch('‘Dare you present yourself to the Secret Chiefs?’', ['Dare to join the Inner Order', 142], ['Excuse yourself', 276]));
def(64, st(-3, 'the fall into the pit'), ch('Water floods into the pit.', ['Reach for the wooden beam', 391], ['Climb up the rungs', 140], ['Wait', 6]));
def(65, iff(['f:redKey', 'f:wRednel'], to(272), LK(272, 101, 'Test your Luck')));
def(66, note('If you lose two Attack Rounds in a row, she escapes. Each wound she gives you costs 4 Stamina.'), fight(foe('Argolis', 8, 13), {foeDmg:4, loseRow:2, loseRowTo:81, win:222}));
def(67, K('spell67'));
def(68, ch('The carriage has stopped; the driver sits still.', ['Attack the driver', 115], ['Open the carriage door', 137], ['Walk away and go after the Man-Orc', 41]));
def(69, iff('has:Hexalpha', to(90), fight([foe('First Zombie Slave', 6, 6), foe('Second Zombie Slave', 5, 7), foe('Third Zombie Slave', 6, 5), foe('Fourth Zombie Slave', 7, 8)], {mode:'all', win:90})));
def(70, ch('Jubar DeMonto’s thimbles: pay two Gold Pieces to play; win and you get them back plus ten more.', ['Play', [{t:'pay', n:2}, to(330)], 'gold>=2'], ['Stand alone at the bar', 361], ['Talk to Eviron', 387]));
def(71, item('Stage Knife'), ch('A scream and a pipe organ somewhere in the theatre.', ['Follow the music', 260], ['Climb back out and leave the Rohmer', 383]));
def(72, lk(1, 'seeing through the drugged ale'), ch('‘Pay us the fee.’', ['Pay Hogg 4 Gold Pieces', [{t:'pay', n:4}, K('fee', {n:4}), to(374)], 'gold>=4'], ['You cannot or will not pay yet', 28]));
def(73, ch('A balding man with the Mark of the Werewolf on his ring walks away.', ['Follow him and question him', 131], ['Go back to watching the Last Octopus', 362]));
def(74, st(-2, 'the orange sphere'), ch('Radu vanishes; three crystal spheres float towards you.', ['Search the temple', 178], ['Study the spheres', 231], ['Flee', 95]));
def(75, st(4, 'supper'), ch('Cries of murder near the Last Octopus.', ['Go and see', 86], ['Keep watching the tavern', 253]));
def(76, lk(1, 'following the Magus'), to(19));
def(77, item('Restorative Fluid'), note('Restorative Fluid: drink it at any time except in a battle for +1 Skill, current and Initial.'), to(172));
def(78, K('price78'));
def(79, iff('f:wDaednu', to(315), [K('back', {n:3})]));
def(80, ch('A Man-Orc assassin drops to the street below.', ['Jump after him (Acrobatics)', 377, 'f:sAcro'], ['Jump after him: Test your Skill', SKT([flag('j377'), to(377)], 252), '!f:sAcro'], ['Don’t jump', 149]));
def(81, end('dead', 'The chain drags you down into the earth.'));
def(82, K('win82'), ch('Jubar storms out.', ['Talk to Eviron', 387], ['Stand alone at the bar', 361]));
def(83, ch('Four hundred weapons are drawn against you.', ['Lock Picking', 208, 'f:sLock'], ['Climb', 249, 'f:sClimb'], ['You have neither', 122, ['!f:sLock', '!f:sClimb']]));
def(84, end('dead', 'The flames trap you with the gold.'));
def(85, K('back85'), ch('You reach the cemetery gates with time to spare.', ['Disguise yourself as a Vampire', 364, ['has:Vampire costume', 'f:sDisg']], ['Wait for the bodysnatchers', 38]));
def(86, ch('Channing organizes search-parties for the Shocker.', ['Offer to help in the hunt', 345], ['Wait, then search the body', 173], ['Go back to watching the Octopus', 253]));
def(87, gold(4), ch('Silas Entador lies dead; a scrap of paper in his hand, an envelope on the mantel.', ['Look at the paper in his hand', 167], ['Open the envelope', 379], ['Leave them and go back downstairs', 268]));
def(88, fight(foe('Mandrake', 7, 8), {win:19}));
def(89, end('dead', 'The carriage fills with water.'));
def(90, iff('f:sLock', to(325), to(153)));
def(91, note('Its metal skin cannot be hurt: rounds you win only save you from injury. Each round you lose costs 3 Stamina.'), K('pred91'));
def(92, ch('The woman with the monocle beckons you to Harbour Row.', ['Go with her', 200], ['Attack her', 392]));
def(93, flag('millSeen'), ch('Weathern Mill: the portcullis traps you inside.', ['Search the ground floor', 39], ['Go up to the loft', 201], ['Go down into the cellar', 389]));
def(94, gold(3), item('Alchemical Sphere'), note('Alchemical Sphere: thrown, it releases a corrosive mist.'), ch('The assassin’s robes searched.', ['Search the rest of the theatre', 3], ['Leave at once', 383]));
def(95, st(-2, 'the strange fire'), ch('The door will not open.', ['Search the temple', 178], ['Study the floating orbs', 231]));
def(96, iff('f:sSneak', to(230), LK(230, 35, 'Creep along the secret corridor: Test your Luck')));
def(97, ch('Lugosh’s abode is empty.', ['Craven Asylum', 393, '!seen:393'], ['The Last Octopus', 57, '!seen:57'], ['Malt Lane', 207, '!seen:207']));
def(98, {t:'stD', d:'1d6', q:'Hogg’s spade: one die', why:'Hogg’s spade'}, K('st3d', {y:123, n:338, q:'Roll three dice against your Stamina'}));
def(99, end('win', 'Karam Gruul is tried and imprisoned; you go home to Narbury.'));
def(100, ch('The door is locked behind you.', ['Pick the lock and give chase', 238, 'f:sLock'], ['Climb', 226, 'f:sClimb'], ['You have neither', end('dead', 'You starve in the room of skeletons.'), ['!f:sLock', '!f:sClimb']]));
def(101, end('dead', 'The alchemical reactant swells you until you burst.'));
def(102, ch('‘Give it another go.’', ['Play again: pay 2 Gold Pieces', [{t:'pay', n:2}, to(330)], 'gold>=2'], ['Keep to yourself at the bar', 361], ['Talk to Eviron', 387]));
def(103, iff('has:Hexalpha', to(90), fight(foe('Zombie Slave', 6, 6), {winBy:{rounds:3, late:153}, win:90})));
def(104, note('The rats: −1 Skill in this fight, and 1 Stamina lost at the start of each Attack Round. His curse: add 1 to every Luck roll in the fight.'), fight(foe('Corpse Master', 9, 13), {skMod:-1, preRound:'rats104', key:'k104', win:[K('lkBack104'), to(175)]}));
def(105, ch('The balcony stands thirty metres up on two columns.', ['Lock Picking', 208, 'f:sLock'], ['Climb', 249, 'f:sClimb'], ['You have neither', 122, ['!f:sLock', '!f:sClimb']]));
def(106, ch('‘Neeeeed foooood.’ The Skull of Mora Tao is hungry.', ['Refuse it', 50], ['Let it feed on your spirit (3 Stamina)', [st(-3, 'the hungry skull'), iff('f:sClimb', to(198), SKT(198, 314, 'Test your Skill, adding 2 to the roll', 2))]]));
def(107, iff('f:sCon', to(360), to(223)));
def(108, st(4, 'sleep'), ch('A hooded figure with the Mark of the Werewolf leaves the Last Octopus.', ['Follow the figure', 139], ['Let it go', iff('f:wCainam', 251, 277)]));
def(109, ch('‘Either pay, or get out.’', ['Sleight of Hand, with the Skull of Mora Tao', 288, ['f:sSleight', 'has:Skull of Mora Tao']], ['Sleight of Hand', 235, ['f:sSleight', '!has:Skull of Mora Tao']], ['Take the blood by force', 367, '!f:sSleight'], ['Leave the shop', [K('back', {n:1})], '!f:sSleight']));
def(110, item('Wooden Hand'), note('The wooden hand is one of the Wards; Mawn Pretoragus the Necromancer can make it a Hand of Glory.'), ch('The wooden hand is in your pack.', ['Go to the Necromancer’s abode', 344], ['Get on with the other Wards', [K('back', {n:1})]]));
def(111, ch('The bale does not stop Conrad.', ['Throw a lantern down on to his head', 214], ['Strike at him with a pitchfork', 4], ['Stand and fight', 350], ['Try to escape', 165]));
def(112, LK(138, 182, 'It reaches for you: Test your Luck'));
def(113, fight([foe('Mister Hogg', 6, 9), foe('Mister Kilmarney', 7, 10)], {mode:'all', rounds:2, after:285, win:285}));
def(114, ch('Radu shows the Cabal the Ethereal Projector.', ['You are disguised as an Orc rogue or a Zombie', 83, 'f:disgOZ'], ['You have an Alchemical Sphere', 304, 'has:Alchemical Sphere'], ['Neither', 237, ['!f:disgOZ', '!has:Alchemical Sphere']]));
def(115, ch('The driver is a dummy; the carriage sets off again.', ['Take the driver’s seat and the reins', 211], ['Climb inside', 137], ['Leave it and go after the assassin', 328]));
def(116, to(369));
def(117, lk(1, 'the ghost'), ch('‘Free the insane.’', ['Go back and free the inmates', [flag('freed')], ['seen:220', '!f:freed']], ['Go on', []]), K('hall'));
def(118, st(-3, 'the rats'), ch('‘Must I remove the final panel?’', ['Give in', 234], ['Refuse', 129]));
def(119, K('dummy119'), to(399));
def(120, st(-2, 'the thugs'), K('goldAll'), ch('The woman with the monocle helps you up.', ['Go with her', 200], ['Attack her', 392]));
def(121, {t:'stD', d:'1d6', mul:2, q:'One die for the rats that bite you (2 Stamina each)', why:'rat bites'}, flag('wRetsam'), note('Write down ‘Retsam’.'), K('mh', {oct:57}));
def(122, end('dead', 'The Cabal makes you the Ethereal Projector’s first victim.'));
def(123, ch('A stair down into the tomb; three doors at the end of the corridor.', ['The north door', 386], ['The east door', 141], ['The west door', 17]));
def(124, K('mh', {oct:23}));
def(125, ch('Footprints lead from a secret door to Berman Street.', ['Follow the trail (Tracking)', 35, 'f:sTrack'], ['Go back to the Last Octopus', iff('f:wCainam', 251, 277)]));
def(126, ch('‘Let’s put an end to this stuff and nonsense!’', ['Go with her to Harbour Row', 200], ['Press home your attack', 282]));
def(127, item('Chain of Argolis'), note('The Chain of Argolis: at the start of any battle except against Gruul, you may bind one opponent with it (it is used up) and go on as if you had won.'), K('back', {n:2}));
def(128, to(172));
def(129, iff('f:sSleight', to(181), end('dead', 'The rats reach your face.')));
def(130, ch('The Angevin Shroud hangs from a guillotine.', ['Follow Hollmann and try to buy it after the tour', 78], ['Hang back and try to steal it', 154]));
def(131, ch('The Cabal’s leader meets at the Last Octopus in three hours.', ['Go at once', 362], ['Go in three hours’ time', 8]));
def(132, ch('Hoofprints lead through the left-hand gate.', ['Follow them', 114], ['Enter the right-hand gate', 199]));
def(133, iff('f:sCon', to(51), to(225)));
def(134, end('dead', 'Your mind snaps in the Necrotic Wilderness of Q’yann.'));
def(135, K('cur', {to:212}), ch('A Dark Elf wants to talk about Karam Gruul.', ['Talk to him', 157], ['Ask to be left alone', 192], ['Attack him', 212]));
def(136, LK(187, 209, 'His bewitchment: Test your Luck'));
def(137, iff('f:sSleight', to(180), to(89)));
def(138, note('Each round you lose costs 3 Stamina. Win one Attack Round and you are clear.'), fight(foe('Obisian Predator', 11, 10), {foeDmg:3, winWounds:1, win:299}));
def(139, ch('A prickling at the back of your neck at the temple door.', ['Enter the temple', 74], ['Go back to the Last Octopus', iff('f:wCainam', 251, 277)]));
def(140, iff('f:sClimb', [note('You have the Climb Special Skill.'), to(256)], ch('The lower rungs pull loose.', ['Pull yourself up on to the beam', 391], ['Wait while the water rises', 170])));
def(141, K('st4d', {y:171, n:196, q:'The Skull of Mora Tao: four dice against your Stamina'}));
def(142, item('Amethyst Icon'), note('Toll the bell at Penkhull and take the icon to Kriswell the Moneylender.'), lk(1, 'deceiving the Rosichalcians'), to(369));
def(143, iff('f:sTrack', to(301), [K('mh', {oct:23})]));
def(144, K('shock144'));
def(145, ch('The patrons are on their feet, weapons ready.', ['Stay and press Eviron further', 120], ['Beat a hasty retreat', 92]));
def(146, ch('‘Ssspare me and I can sssave your life.’', ['Promise not to harm her', 297], ['Finish her off', 239]));
def(147, end('dead', 'Gruul turns you back into a Moonrunner.'));
def(148, iff('f:sCon', to(359), to(26)));
def(149, K('cur', {to:223}), ch('Guard Captain Furneaux thinks you are the assassin.', ['Attack the guards', 223], ['Tell Furneaux what really happened', 107], ['Escape through the window', 278]));
def(150, {t:'stD', d:'1d6+6', q:'The fall: one die plus 6 from your Stamina', why:'the fall'}, lk(1, 'a narrow escape'), flag('wCainam'), note('Write down ‘Cainam’.'), K('mh', {oct:57}));
def(151, end('dead', 'They drive a stake through your heart.'));
def(152, ch('Five doors lead off the hall.', ['Big Laffs', 220], ['Nosh', 275], ['Big Trubbull', 287], ['Fat Maggots', 117], ['Wipefeet (back the way you came)', 58]));
def(153, iff('f:sSleight', [note('Sleight of Hand: you slip your bonds.'), to(114)], LK(LK(114, end('dead', 'The rope snaps and you fall on to the spikes.'), 'Test your Luck again'), end('dead', 'The rope snaps and you fall on to the spikes.'), 'The burning rope: Test your Luck')));
def(154, iff('has:Skull of Mora Tao', to(106), iff('f:sClimb', to(198), SKT(198, 314, 'Climb the guillotine: Test your Skill, adding 2 to the roll', 2))));
def(155, fight(foe('Man-Orc Assassin', 9, 7), {win:281}));
def(156, lk(1, 'the Shocker’s memories'), to(19));
def(157, st(-2, 'the rope'), SKT(274, 177, 'Free yourself from the cord: Test your Skill'));
def(158, fight(foe('Fogwalker', 7, 8), {win:[K('plague'), ch('The door is locked.', ['Use the Red Key', [flag('redKey'), to(65)], 'has:Red Key'], ['Pick the lock', 65, 'f:sLock'], ['Run to the bonfire', 21, ['!has:Red Key', '!f:sLock']], ['The bell-tower', 397, ['!has:Red Key', '!f:sLock']], ['The door with the red cross', 48, ['!has:Red Key', '!f:sLock']], ['The door beneath the wooden sign', 286, ['!has:Red Key', '!f:sLock']])]}));
def(159, ch('The runes on the slab of the Mask of Belthegor.', ['You can read the runes: turn to the paragraph they give', [K('pz', {key:159})]], ['Remove the mask by force', 31], ['Go to meet your contact at Sanger’s Beacon', 380], ['Give up this part of the quest', [K('back', {n:2})]]));
def(160, ch('The skull’s shriek brings the Provosts.', ['Attack them', 26], ['Bribe them', 14], ['Fool them', 148]));
def(161, flag('wDaednu'), note('Write down ‘Daednu’.'), ch('Three doors at the end of the tomb corridor.', ['The north door', 386], ['The east door', 141], ['The west door', 17]));
def(162, iff('has:Poison Antidote', to(193), to(47)));
def(163, ch('The carriage races towards the Border River.', ['Keep waiting', 346], ['Attack the driver', 266], ['Climb down into the carriage', 137], ['Drop off and go back to the Guard Post', 328]));
def(164, end('dead', 'The Ashvaal sludge sucks you down.'));
def(165, iff('f:millFire', to(370), to(350)));
def(166, ch('A scream and a pipe organ deep in the building.', ['Follow the dirge', 260], ['Run out of the theatre', 383]));
def(167, note('Entador’s note: ‘Rosy Chalice Last Octopus’.'), ch('The envelope addressed to you.', ['Open it', 379], ['Leave it and go downstairs', 268]));
def(168, item('Rosy Chalice brooch'), note('‘Bring this token. Here. Tonight. Midnight.’'), to(92));
def(169, ch('A Gallantarian patrol; the Cabal comes after you.', ['Stay and help the patrol', 388], ['Desert them to get Gruul to Royal Lendle sooner', 99]));
def(170, K('st4d', {y:97, n:null, q:'Free yourself from the corpses: four dice against your Stamina', die:'You become the thirteenth body in the pit.'}));
def(171, ch('An ancient warrior bars the way: ‘Give me the skull.’', ['Give it to him', 79], ['Refuse', 216]));
def(172, iff('f:freed', to(183), to(302)));
def(173, iff('f:sSleight', to(307), LK(307, 331, 'Search the body unnoticed: Test your Luck')));
def(174, ch('‘Give us our money.’', ['Pay Hogg 8 Gold Pieces', [{t:'pay', n:8}, K('fee', {n:8}), to(374)], 'gold>=8'], ['You cannot or will not pay yet', 28]));
def(175, lk(1, 'defeating the Corpse Master'), ch('The Corpse Master is dust.', ['Inspect the body of the Man-Orc', 94], ['Look through the other rooms', 3], ['Leave the theatre', 383]));
def(176, ch('The door is locked.', ['Pick the lock', 284, 'f:sLock'], ['Prise it open: Test your Skill', SKT(284, 53), '!f:sLock'], ['Leave the house in Divil’s Lane', [K('back', {n:2})]]));
def(177, st(-2, 'the rope'), SKT(274, 177, 'Test your Skill again'));
def(178, st(-2, 'the blazing pain'), ch('You cannot search further.', ['Hurry out of the temple', 95], ['Look closer at the crystals', 241]));
def(179, iff('f:sCombat', [fight([foe('First Rosichalcian', 7, 7), foe('Second Rosichalcian', 6, 8), foe('Third Rosichalcian', 8, 4), foe('Fourth Rosichalcian', 7, 9), foe('Fifth Rosichalcian', 5, 12)], {mode:'all', rounds:2, after:35, win:35})], end('dead', 'You fall beneath the long knives.')));
def(180, LK(363, 309, 'The current drags you out: Test your Luck'));
def(181, st(-3, 'the rats'), to(369));
def(182, end('dead', 'The Predator tosses you into a lightning bolt.'));
def(183, flag('wRotkod'), note('Write down ‘Rotkod’.'), unflag('warden'), K('mh', {oct:57}));
def(184, K('cur', {to:353}), ch('The old lady is a Xen-Viper in disguise.', ['Attack the Xen-Viper', 353], ['Hurry on up to Entador’s lodgings', 9]));
def(185, end('dead', 'The metal dummy burns you.'));
def(186, K('back', {n:3}));
def(187, fight(foe('Baron Milescu', 9, 15), {win:iff('has:Stake', 352, 312)}));
def(188, K('notura0'), to(30));
def(189, gold(25), item('Letter of Introduction'), flag('mill'), note('Bennet’s diary: Conrad Zaar of Weathern Mill is a spy for the Cabal. The guide offers Weathern Mill (93) where you may go.'), ch('The drawer is open.', ['Attend to Bennet', 149], ['Go to the window', 80]));
def(190, flag('wQyann'), item('Hand of Glory'), note('Write down ‘Q’yann’. The Hand of Glory: in a battle, the foe fights at −1 Skill, and you lose 1 Stamina at the start of it.'), K('back', {n:3}));
def(191, to(35));
def(192, st(-2, 'the rope'), SKT(274, 177, 'Escape the cord: Test your Skill'));
def(193, drop('Poison Antidote'), flag('brass193'), K('hall'));
def(194, ch('Channing lets you go.', ['Offer to join the hunt', 345], ['Stay and await developments', 290], ['Go back to the Last Octopus', 253]));
def(195, iff('f:sSneak', to(301), to(246)));
def(196, st(-2, 'the skull feeds'), to(171));
def(197, ch('A rowing boat facing the tavern; you are very tired.', ['Take a nap now', 108], ['Sleep later', 384]));
def(198, item('Angevin Shroud'), note('The Angevin Shroud: at any time except in a battle, drape it over yourself to restore your Stamina to its Initial score (it is used up).'), iff('f:wCainam', to(295), [K('back', {n:1})]));
def(199, st(-2, 'the hurling'), iff('has:Hexalpha', to(400), end('dead', 'An invisible foe crushes you.')));
def(200, K('vh200'));
def(201, fight(foe('Conrad Zaar', 7, 6), {win:16}));
def(202, ch('‘Two extra shinies fer labour costs.’', ['Pay them', [{t:'pay', n:2}, to(98)], 'gold>=2'], ['Tell Hogg to get back to work', 113]));
def(203, item('Inmate’s Locket'), ch('You could free the inmates by leaving this door open.', ['Leave it open: free the inmates', [flag('freed')]], ['Leave them', []]), K('hall'));
def(204, ch('The Provosts have seen you.', ['Attack them', 26], ['Bribe them', 14], ['Fool them', 148]));
def(205, item('Poison Antidote'), note('The Octopus is Masky’s cover.'), to(44));
def(206, ch('‘Neeeeed foooood.’ The Skull of Mora Tao wants your spirit.', ['Refuse', 191], ['Feed it (4 Stamina)', [st(-4, 'the hungry skull'), to(296)]]));
def(207, iff('f:sDisg', to(184), to(9)));
def(208, SKT(300, 122, 'Up the swivelling stair: Test your Skill'));
def(209, {t:'stD', d:'2d6', q:'Two dice: the blood the Vampire takes', why:'the Vampire’s feeding'}, RET);
def(210, iff('f:sTrack', to(358), to(159)));
def(211, st(-2, 'the slimy reins'), ch('The horses swerve towards the river.', ['Try to slow the horses', 346], ['Climb inside the carriage', 137], ['Leap off and go back to the Guard Post', 328]));
def(212, fight(foe('Dark Elf Assassin', 8, 7), {win:243}));
def(213, ch('A second-floor window at the back of the Rohmer.', ['Climb the drainpipe (Climb)', 71, 'f:sClimb'], ['Climb it without the skill', 247, '!f:sClimb'], ['Go back to the side door', 394], ['Leave the Rohmer', 383]));
def(214, flag('millFire'), note('The mill is on fire.'), ch('Conrad climbs on through the flames.', ['Stand and fight', 350], ['Escape', 165]));
def(215, to(29));
def(216, item('Skull of Mora Tao'), note('The Skull of Mora Tao: when you are told it wants your spirit, do as the book says; you may not eat Provisions until you have fed it.'), iff('f:wDaednu', to(315), [K('back', {n:3})]));
def(217, flag('wRennur'), note('Write down ‘Rennur’.'), iff('f:wEsproc', to(188), to(300)));
def(218, ch('You watch the Last Octopus from an old rowing boat.', ['Take a nap now', 108], ['Sleep later', 384]));
def(219, lk(1, 'the locket'), drop('Inmate’s Locket'), to(19));
def(220, iff('f:warden', to(203), to(264)));
def(221, K('back', {n:1}));
def(222, ch('Argolis is only stunned.', ['Flee', 81], ['Bind her with the chain again', 294], ['Throw her back into the pit', 127]));
def(223, fight([foe('Furneaux', 7, 8), foe('First Guard', 6, 6), foe('Second Guard', 7, 5)], {mode:'all', win:124}));
def(224, st(2, 'a pickled rat'), ch('Two gates lead into the tower.', ['Tracking', 132, 'f:sTrack'], ['The left-hand gate', 114, '!f:sTrack'], ['The right-hand gate', 199, '!f:sTrack']));
def(225, to(104));
def(226, iff('f:wDaednu', to(315), [K('back', {n:3})]));
def(227, drop('Alchemical Sphere'), lk(1, 'winning this round'), to(399));
def(228, LK(190, 134, 'The Door Beyond: Test your Luck'));
def(229, flag('millFire'), unflag('wDarnoc'), note('The mill is on fire.'), ch('The portcullis is still down.', ['Look on the ground floor', 39, '!seen:39'], ['Go up to the loft', 201]));
def(230, iff('has:Skull of Mora Tao', to(206), to(296)));
def(231, st(-2, 'the sword sphere'), ch('The lock, the shield and the sword.', ['Strike the lock', 306], ['Strike the shield', 366], ['Strike the sword', 40]));
def(232, ch('Crabb offers refreshments.', ['Accept', 36], ['Decline', 152]));
def(233, K('cur', {to:212}), ch('A Dark Elf wants to talk about Karam Gruul.', ['Talk to him', 157], ['Ask to be left alone', 192], ['Attack him', 212]));
def(234, lk(-1, 'giving in'), st(-3, 'the rats'), iff('f:sSleight', to(181), end('dead', 'The rats eat you alive.')));
def(235, item('Blood of Baron Milescu'), note('The Blood of Baron Milescu: after each battle you win, Test your Luck (it costs no Luck); if Unlucky, the guide takes you to 49 and back afterwards.'), K('back', {n:1}));
def(236, ch('A curtain of green mist between you and the Man-Orc.', ['Run through the mist', 60], ['Hold back', 143]));
def(237, K('cabal237'));
def(238, iff('f:sAcro', to(270), to(79)));
def(239, iff(['f:sSneak|has:Lishek’s Warning'], to(398), LK(398, 46, 'The last steps: Test your Luck')));
def(240, ch('Gruul is caught; the soldiers fall into panic.', ['Seize Gruul and ride on', 99], ['Wait with the soldiers', 372]));
def(241, flag('wDarnoc'), note('Write down ‘Darnoc’.'), ch('‘Zaar! Is it you?’', ['Change your mind and ‘report’', 262], ['Search the ground floor', 39, '!seen:39'], ['Go up to the loft', 201]));
def(242, K('spell242'));
def(243, gold(11), item('Curative Potion'), note('Curative Potion: drink it at any time except in a battle for +3 Stamina and +1 Luck.'), ch('‘I think you’d better leave.’', ['Stand your ground and reason with her', 120], ['Leave the Last Octopus', 92]));
def(244, ch('Gruul begs you to throw the torch away.', ['Do as he asks and go on without a light', 342], ['Refuse and tell him to be quiet', 88]));
def(245, K('cur', {to:26}), ch('Two Man-Orc Provosts guard the gallows.', ['Attack the Provosts', 26], ['Bribe them', 14], ['Fool them into giving you the hand', 148], ['Steal the hand while they are busy', 395]));
def(246, item('Brass Key'), K('hall'));
def(247, st(-1, 'the broken drainpipe'), ch('The drainpipe is gone.', ['Take the side door', 394], ['Leave the theatre', 383]));
def(248, K('back', {n:3}));
def(249, to(300));
def(250, K('cur', {to:375}), ch('He waits with his hand held out.', ['Shake his hand', 185], ['Attack', 375], ['Throw an Alchemical Sphere at him', 227, 'has:Alchemical Sphere'], ['Withdraw your offer and walk away', 399]));
def(251, fight(foe('Conrad, the Maniac Guard', 10, 12), {win:52}));
def(252, st(-5, 'the fall'), K('cur', {to:41}), ch('The assassin talks to someone in a carriage, then hurries down an alley.', ['Follow the assassin', 41], ['Approach the carriage', 292], ['Start the manhunt', [K('mh', {oct:23})]]));
def(253, iff('has:Inmate’s Locket', to(219), to(376)));
def(254, SKT(294, 66, 'Keep your cool with the chain: Test your Skill'));
def(255, ch('The bat flies deeper into the tomb.', ['Follow the bat', 100], ['Search the room', 326], ['The north door', 386], ['The east door', 141]));
def(256, to(97));
def(257, K('spell257'));
def(258, item('Blood of Baron Milescu'), note('The Blood of Baron Milescu: after each battle you win, Test your Luck (it costs no Luck); if Unlucky, the guide takes you to 49 and back afterwards.'), K('kiennar258'), K('back', {n:1}));
def(259, gold(10), item('Hexalpha'), prov(1), note('The Hexalpha: no Zombie will harm you while you carry it (Fogwalkers are not Zombies).'), fight(foe('Fogwalker', 7, 8), {win:[K('plague'), ch('Where now?', ['The bonfire', 21], ['The bell-tower', 397], ['The door with the red cross', 48], ['The door with the rose-shaped handle', 158])]}));
def(260, K('cur', {to:104}), ch('The Corpse Master stands over the dead assassin.', ['Flee', 121], ['Attack the Corpse Master', 104], ['Hold your ground', 32]));
def(261, iff('f:sCombat', fight(foe('Dark Elf Assassin', 8, 7), {win:243}), [note('Still reeling from the throttling: −1 Skill for this battle.'), fight(foe('Dark Elf Assassin', 8, 7), {skMod:-1, win:243})]));
def(262, LK(229, 27, 'The gargoyle explodes: Test your Luck'));
def(263, ch('‘Neeeeed foooood.’ The Skull of Mora Tao is hungry.', ['Refuse', 160], ['Feed it (2 Stamina)', [st(-2, 'the hungry skull'), iff('f:sSneak', to(371), to(204))]]));
def(264, fight([foe('First Inmate', 6, 9), foe('Second Inmate', 5, 8), foe('Third Inmate', 7, 5), foe('Fourth Inmate', 6, 4)], {mode:'all', win:7}));
def(265, st(-2, 'the rock'), ch('Two gates lead into the tower.', ['Tracking', 132, 'f:sTrack'], ['The left-hand gate', 114, '!f:sTrack'], ['The right-hand gate', 199, '!f:sTrack']));
def(266, ch('The driver falls.', ['Take the reins', 211], ['Climb inside the carriage', 137], ['Jump down and go after the assassin', 328]));
def(267, end('dead', 'Gruul fires the Ethereal Projector.'));
def(268, K('mh', {oct:57}));
def(269, K('back', {n:1}));
def(270, note('Each round you lose, the warrior gains 1 Skill.'), fight(foe('Ancient Warrior', 6, 9), {onRound:'up270', win:216}));
def(271, ch('The Corpse Master does not believe you.', ['Say you serve the City Guard', 225], ['Say you serve the Cabal of the Werewolf', 133], ['Attack him', 104], ['Flee', 121]));
def(272, ch('Gruul and Radu over the maps; Radu flees behind the flag.', ['Seize Gruul', 244], ['Go after the Magus', 76]));
def(273, K('spell273'));
def(274, iff('f:sCombat', to(261), LK(261, 177, 'Throw him over your shoulder: Test your Luck')));
def(275, to(172));
def(276, iff('f:sAcro', [note('With your Acrobatics you fight the Jai-Hulud as normal.'), fight(foe('Jai-Hulud', 9, 8), {win:54})], [note('Each Attack Round the guide rolls three dice for the Jai-Hulud and uses the two highest: first roll his third die, then the round.'), fight(foe('Jai-Hulud', 9, 8), {preRoll:'x3', onRound:'x3fix', win:54})]));
def(277, ch('‘Murder! The Shocker!’', ['Hurry along to see', 86], ['Stay where you are', 253]));
def(278, ch('A Word of Wyrding fills the window.', ['Go on towards the window', 336], ['Attack the guards', 223], ['Talk your way out', 107]));
def(279, iff('has:Alchemical Sphere', to(62), iff('f:sClimb', to(91), [K('pred279')])));
def(280, iff('f:sAcro', to(29), LK(29, end('dead', 'The horses trample you.'), 'Leap aside: Test your Luck')));
def(281, lk(1, 'defeating the assassin'), gold(3), item('Alchemical Sphere'), note('Alchemical Sphere: thrown, it releases a cloud of corrosive mist.'), K('mh', {oct:23}));
def(282, st(-2, 'the mystic force'), lk(-1, 'the mystic force'), iff('has:Rosy Chalice brooch', to(197), to(218)));
def(283, st(-2, 'the sword sphere'), ch('The temple door flies open.', ['Strike the sword', 25], ['Go back to the Last Octopus', iff('f:wCainam', 251, 277)]));
def(284, drop('Wooden Hand'), ch('Pretoragus takes the hand through the Door Beyond.', ['Follow him', 228], ['Wait in the dark', 190]));
def(285, ch('‘Show some mercy, yer swine!’', ['Let the rogues be', 98], ['Deal with them once and for all', 123]));
def(286, fight(foe('Fogwalker', 7, 8), {win:[K('plague'), iff('has:Amethyst Icon', to(317), to(327))]}));
def(287, iff(['f:sLock|has:Brass Key'], to(77), LK(365, 162, 'Big Trubbull: Test your Luck')));
def(288, ch('‘Neeeeed foooood.’', ['Feed the skull (2 Stamina)', [st(-2, 'the hungry skull'), to(235)]], ['Refuse', 221]));
def(289, ch('‘Matters political and mystical?’', ['Yes', 168], ['No', 145]));
def(290, end('dead', 'Captain Thurtell arrests you for Bennet’s murder.'));
def(291, prov(2), K('costume291'), ch('Smoke: the corridor is ablaze.', ['Examine the strongbox', 84], ['Hurry out of the building', 383]));
def(292, ch('The carriage starts to roll.', ['Shout to the driver to stop', 68], ['Jump up on to the rear', 396]));
def(293, ch('Conrad gets up again, machete in hand.', ['Flee', 165], ['Look for another way to defeat him', 308]));
def(294, end('dead', 'The chain binds you to the prison chair.'));
def(295, fight(foe('Conrad, the Maniac Guard', 10, 12), {win:269}));
def(296, note('Penkhull, north of the city.'), iff('f:sSneak', to(369), LK(369, 35, 'Tiptoe back up: Test your Luck')));
def(297, item('Lishek’s Warning'), ch('‘The top ssstep isss a trap.’', ['Slay the Xen-Viper', 239], ['Let her go', 324]));
def(298, flag('disgOZ'), note('You are disguised as a Zombie slave.'), st(-2, 'the whip'), ch('‘Get that rock lifted.’', ['Do as he says', 265], ['Pretend you don’t understand', 69]));
def(299, ch('Your blow glances off in a shower of sparks.', ['Leap back to the attack', 182], ['Think of another way', 279]));
def(300, K('gruul300'));
def(301, ch('The assassin slips into the Rohmer Theatre.', ['Follow him through the side door', 394], ['Search for another entrance', 213], ['Leave and follow other leads', 383]));
def(302, note('If the monster’s Attack Strength is ever a double, it breaks your weapon (−1 Skill). Bring it to 4 Stamina or less and you are through.'), fight(foe('Kauderwelsch Monster', 11, 14), {downAt:4, onRound:'brk302', win:183}));
def(303, K('goldAll'), K('back', {n:4}));
def(304, drop('Alchemical Sphere'), iff('f:sLock', to(208), iff('f:sClimb', to(249), to(122))));
def(305, st(-2, 'the maggots'), ch('‘Now that you have touched the chain, there is no turning back!’', ['Remove the chain from Argolis', 22], ['Flee', 81]));
def(306, st(-2, 'the sword sphere'), ch('The shield protects the lock.', ['Strike the sword', 40], ['Strike the shield', 366]));
def(307, prov(1), item('Rosy Chalice brooch'), lk(1, 'the find'), note('The note: ‘Eternal Fraternity of the Rosy Chalice — midnight — the Last Octopus’.'), ch('Channing is finished.', ['Offer to help look for the Shocker', 345], ['Stay and await developments', 290], ['Go back to the Last Octopus', 253]));
def(308, ch('Strike Conrad on the ladder.', ['Drop a bale of hay on him', 111], ['Throw the lantern at his head', 214], ['Use a pitchfork on him', 4]));
def(309, K('lose309'), ch('‘Give us a shiny.’', ['Give the beggar a Gold Piece', [{t:'pay', n:1}, to(2)], 'gold>=1'], ['Don’t', 44]));
def(310, iff('f:sTrack', to(240), to(267)));
def(311, flag('allIn'), to(82));
def(312, drop('Blood of Baron Milescu'), RET);
def(313, ch('‘Pass the ritual of Baphet or die.’', ['Attack the creature', 333], ['Do nothing and wait', 42]));
def(314, LK([], st(-4, 'the blade'), 'The falling blade: Test your Luck'), ch('The doorman is coming.', ['Rejoin the party to buy the shroud', 78], ['Leave the Chamber of Horrors', iff('f:wCainam', 295, [K('back', {n:1})])]));
def(315, iff('f:sSneak', to(186), [K('cur', {to:151}), ch('A mob of vampire-hunters.', ['Fight your way out', 151], ['Submit to mob justice', 303])]));
def(316, ch('A scream, then the pipe organ.', ['Follow the music', 260], ['Leave the Rohmer', 383]));
def(317, item('Red Key'), flag('wRednel'), note('Write down ‘Rednel’. ‘Open the door with the rose handle, but count to ten before you enter.’'), to(327));
def(318, iff('f:sCon', to(246), LK(246, 128, 'Fool Crabb: Test your Luck')));
def(319, SKT(189, 149, 'Prise the drawer: Test your Skill, adding 1 to the roll', 1));
def(320, lk(1, 'escaping the Maniac Guard'), flag('wCainam'), note('Write down ‘Cainam’.'), K('mh', {oct:57}));
def(321, K('loseSkills'), iff('f:wEsproc', to(188), to(300)));
def(322, item('Chain of Argolis'), note('The Chain of Argolis: at the start of any battle except against Gruul, you may bind one opponent with it (it is used up) and go on as if you had won.'), K('back', {n:2}));
def(323, item('Mask of Belthegor'), note('Belthegor’s Gift: at any time except in a battle, wear the mask to gain one more Special Skill of your choice (the mask is then gone).'), K('back', {n:2}));
def(324, flag('wKehsil'), note('Write down ‘Kehsil’.'), ch('‘The Massster will deal with you.’', ['Go on up to Entador’s lodgings', 398], ['Leave Malt Lane', [K('mh', {oct:57})]]));
def(325, ch('You lock the gate on the Zombies.', ['Tracking', 132, 'f:sTrack'], ['The left-hand gate', 114, '!f:sTrack'], ['The right-hand gate', 199, '!f:sTrack']));
def(326, ch('Footsteps in the corridor, but no one is there.', ['The north door', 386], ['The east door', 238]));
def(327, iff('f:sAcro', [], LK(LK([], end('dead', 'Kriswell gives you the plague.'), 'Dodge him again: Test your Luck'), end('dead', 'Kriswell gives you the plague.'), 'Dodge the plague-ridden moneylender: Test your Luck')), iff('!has:Red Key', item('Red Key'), []), ch('Kriswell is dead.', ['Search his home', 259], ['Run to the bonfire', 21], ['The bell-tower', 397], ['The door with the red cross', 48], ['The door with the rose-shaped handle', 158]));
def(328, iff('f:sTrack', to(41), [K('mh', {oct:23})]));
def(329, K('payBribe'), to(110));
def(330, iff('f:sSleight', ch('Jubar’s thimbles fly round.', ['Win the game', 82], ['Lose on purpose, to play again for higher stakes', 311]), LK(82, 102, 'Follow the coin: Test your Luck')));
def(331, iff('f:sCon', to(194), to(290)));
def(332, K('mh', {oct:57}));
def(333, iff('has:Stage Knife', to(116), ch('The Rosichalcians draw long knives.', ['Surrender to the Imperator', 35], ['Fight your way out', 179])));
def(334, ch('A note: ‘Gruul. The Cabal. Sanger’s Beacon. Now.’', ['Go on to the Shrine of Belthegor', 210], ['Meet the contact at Sanger’s Beacon', 380]));
def(335, K('spell335'));
def(336, st(-2, 'the Wyrding'), sk(-1, 'the Wyrding', {init:true}), lk(-1, 'the Wyrding', {init:true}), ch('The guards gather round you.', ['Tell Furneaux the truth', 107], ['Attack the guards', 223]));
def(337, ch('A hooded figure with the Mark of the Werewolf leaves the tavern.', ['Tail the figure', 139], ['Let it go', iff('f:wCainam', 251, 277)]));
def(338, end('dead', 'The body-snatchers sell your body.'));
def(339, prov(2), ch('Smoke: the corridor is on fire.', ['Look at the strongbox', 84], ['Hurry out of the building', 383]));
def(340, ch('‘Forty Gold.’', ['Pay 40 Gold Pieces', [{t:'pay', n:40}, to(258)], 'gold>=40'], ['Want it but won’t pay that much', 109], ['Leave it with Kiennar', [K('back', {n:1})]]));
def(341, iff('f:sSneak', to(130), ch('‘That’ll be three shinies.’', ['Pay 3 Gold Pieces', [{t:'pay', n:3}, to(130)], 'gold>=3'], ['Refuse and leave', [K('back', {n:1})]])));
def(342, end('dead', 'The Mandrake Gruul turns your body inside out.'));
def(343, K('cur', {to:375}), ch('A veiled man offers you gold to join him.', ['Pretend to accept', 34], ['Attack', 375], ['Throw an Alchemical Sphere', 227, 'has:Alchemical Sphere'], ['Refuse and walk away', 399]));
def(344, ch('The Necromancer’s door.', ['Try the handle', 176], ['Leave', [K('back', {n:2})]]));
def(345, K('pz345'));
def(346, LK(363, 309, 'Swim free: Test your Luck'));
def(347, fight(foe('Blood Bat', 5, 6), {win:ch('The bat is dead.', ['Search the room', 326], ['The north door', 386], ['The east door', 141])}));
def(348, ch('‘Changed your mind about refreshment?’', ['Yes', 36], ['No', [K('hall')]]));
def(349, flag('disgOZ'), note('You are disguised as an Orc rogue.'), iff('f:sCon', to(224), LK(224, 153, 'Bluff the overseer: Test your Luck')));
def(350, fight(foe('Conrad, the Maniac Guard', 10, 12), {win:293}));
def(351, iff(['f:disgBrician|f:sCon'], to(168), to(145)));
def(352, drop('Blood of Baron Milescu'), drop('Stake'), lk(1, 'destroying the Baron'), RET);
def(353, note('At the start of each Attack Round the guide Tests your Luck (no Luck lost); Unlucky, and she escapes. Bring her to 3 Stamina or less to win.'), fight(foe('Xen-Viper', 8, 7), {downAt:3, preRoll:'xv353', win:146}));
def(354, ch('‘Yer better help.’', ['Start digging', 98], ['Wait while they rest', 202]));
def(355, iff('f:sSleight', to(166), SKT(166, 373, 'The wire net: Test your Skill, adding 2 to the roll', 2)));
def(356, K('spell356'));
def(357, flag('p378'), note('The Shocker went down the sewers. If you meet it again, the guide offers 378.'), lk(1, 'the discovery'), K('mh', {oct:0}));
def(358, to(159));
def(359, to(110));
def(360, K('mh', {oct:23}));
def(361, K('sheet361'), iff('f:disgBrician', to(289), to(135)));
def(362, iff('f:sAcro', [note('With your Acrobatics you fight the Jai-Hulud as normal.'), fight(foe('Jai-Hulud', 9, 8), {win:54})], [note('Each Attack Round the guide rolls three dice for the Jai-Hulud and uses the two highest: first roll his third die, then the round.'), fight(foe('Jai-Hulud', 9, 8), {preRoll:'x3', onRound:'x3fix', win:54})]));
def(363, ch('‘Give us a shiny.’', ['Give the beggar a Gold Piece', [{t:'pay', n:1}, to(2)], 'gold>=1'], ['Don’t', 44]));
def(364, LK(161, 354, 'You knock the cross away: Test your Luck'));
def(365, flag('brass193'), K('hall'));
def(366, lk(1, 'breaking the shield'), st(-2, 'the sword sphere'), ch('The sword glows orange.', ['Strike the sword', 25], ['Strike the lock', 283]));
def(367, item('Blood of Baron Milescu'), flag('wRanneik'), note('Write down ‘Ranneik’. The Blood of Baron Milescu: after each battle you win, Test your Luck (it costs no Luck); if Unlucky, the guide takes you to 49 and back afterwards.'), K('back', {n:1}));
def(368, st(-2, 'the blood in your eyes'), ch('The bat makes for the door.', ['Attack it', 347], ['Let it go', 255]));
def(369, K('cur', {to:21}), ch('Fogwalkers shuffle out of the fog.', ['Stand by the bonfire', 21], ['Climb the bell-tower', 397], ['The door with the red cross', 48], ['The door with the rose doorknob', 158], ['The door beneath the wooden sign', 286]));
def(370, iff('f:sAcro', to(320), LK(320, 150, 'Grab a windmill sail: Test your Luck')));
def(371, to(110));
def(372, end('dead', 'Your heart bursts in the grip of an unnatural fear.'));
def(373, end('dead', 'The wire net slices through you.'));
def(374, iff('f:sTrack', to(85), [K('back', {n:2})]));
def(375, ch('Your flying kick.', ['Use the Combat Special Skill', [flag('u375', 'c'), to(119)], 'f:sCombat'], ['Use the Acrobatics Special Skill', [flag('u375', 'a'), to(119)], 'f:sAcro'], ['Test your Luck', LK([flag('u375', 'l'), to(119)], 185, 'The flying kick: Test your Luck')]));
def(376, iff('has:Rosy Chalice brooch', to(313), ch('The tavern goes dark at midnight.', ['Sneak in to see', 96], ['Keep watch from the wharf', 362])));
def(377, K('st377'), K('cur', {to:41}), ch('The assassin talks to someone in a carriage, then runs.', ['Pursue the assassin', 41], ['Approach the carriage', 292], ['Start the manhunt', [K('mh', {oct:23})]]));
def(378, K('st4d', {y:[fn('brave')], n:73, q:'Four dice against your Stamina: do you master your fear?'}));
def(379, iff('has:Poison Antidote', [drop('Poison Antidote'), ch('The antidote saves you.', ['Look at the note in Entador’s hand', 167, '!seen:167'], ['Leave', 268])], end('dead', 'Gruul’s poisoned letter kills you.')));
def(380, K('cur', {to:112}), ch('An Obisian Predator waits at the obelisk.', ['Attack it', 112], ['Flee', 15], ['Think of something else', 279]));
def(381, flag('bell'), note('The bell keeps the Fogwalkers away: from now on, ignore any Fogwalker you are told to face.'), ch('Where now?', ['The bonfire', 21], ['The door with the red cross', 48], ['The door with the rose-shaped handle', 158], ['The door beneath the wooden sign', 286]));
def(382, fight(foe('Troll Warden', 9, 9), {win:18}));
def(383, K('mh', {oct:57}));
def(384, st(-2, 'drowsiness'), LK(337, iff('f:wCainam', 251, 277), 'Stay awake: Test your Luck'));
def(385, K('cur', {to:305}), ch('Argolis bursts up, bound to her chair.', ['Attack Argolis', 305], ['Flee', 81], ['Do as she commands', 22]));
def(386, iff('f:sLock', to(56), ch('The north door is locked.', ['The east door', 141, '!seen:141'], ['The west door', 17, '!seen:17'])));
def(387, ch('‘About what, exactly?’', ['The Shocker', 13], ['The Cabal of the Werewolf', 145], ['The Eternal Fraternity of the Rosy Chalice', 351], ['Karam Gruul', 233]));
def(388, fight([foe('Raven Lord', 6, 8), foe('Orc Assassin', 7, 6), foe('Troll Torturer', 8, 9)], {mode:'all', win:LK(240, 310, 'Test your Luck')}));
def(389, ch('‘Zaar! Report!’', ['Report', 262], ['Stay silent', 241]));
def(390, iff('f:sSleight', to(72), ch('‘Sink the flagon.’', ['Drink the ale', 11], ['Refuse', 174])));
def(391, st(-2, 'the razor'), sk(-1, 'the lost fingers', {init:true}), ch('The water keeps rising.', ['Climb the rungs', 140, '!seen:140'], ['Pray to your gods', 170]));
def(392, fight(foe('Monocled Woman', 7, 10), {rounds:1, after:126, win:126}));
def(393, iff('has:Letter of Introduction', to(232), iff('f:sDisg', to(382), to(332))));
def(394, LK(316, 355, 'Into the dark theatre: Test your Luck'));
def(395, iff('f:sSneak', iff('has:Skull of Mora Tao', to(263), to(371)), to(204)));
def(396, ch('You are on the roof of the carriage.', ['Attack the driver', 266], ['Climb down inside', 137], ['Wait and see where it goes', 163]));
def(397, fight(foe('Fogwalker', 7, 8), {win:[K('plague'), ch('The ladder is hacked to pieces.', ['Climb the scaffold (Climb)', 381, 'f:sClimb'], ['The bonfire', 21], ['The door with the red cross', 48], ['The door with the rose-shaped handle', 158], ['The door beneath the wooden sign', 286])]}));
def(398, to(87));
def(399, K('oct399'), ch('The Last Octopus in the early morning.', ['Talk with the landlady', 387], ['Stand alone at the bar', 361], ['Join the game', 70]));
def(400, note('Each round you win, you gain the Stamina your foe loses.'), fight(foe('Ectoplasmic Lurker', 10, 8), {onRound:'drain', win:114}));
const PG0 = 14, PGN = 128;
const PG = [0,  14,  15,  15,  15,  15,  16,  16,  16,  16,  16,  17,  17,  17,  17,  17,  18,  18,  19,  19,  19,  20,  20,  20,  20,  21,  21,  21,  21,  22,  22,  23,  23,  23,  23,  24,  24,  24,  24,  25,  25,  25,  26,  26,  26,  27,  27,  27,  27,  28,  28,  28,  29,  29,  29,  29,  29,  30,  30,  30,  30,  31,  31,  32,  32,  32,  33,  33,  33,  33,  34,  34,  34,  35,  35,  36,  36,  36,  36,  37,  37,  37,  37,  38,  38,  38,  38,  39,  39,  40,  40,  40,  40,  40,  41,  41,  41,  41,  41,  42,  42,  43,  43,  43,  43,  44,  44,  44,  44,  45,  45,  45,  45,  45,  46,  46,  47,  47,  47,  47,  48,  48,  48,  49,  49,  49,  49,  50,  50,  50,  51,  51,  52,  52,  52,  52,  52,  53,  53,  53,  54,  54,  54,  54,  55,  55,  56,  56,  56,  56,  57,  57,  57,  57,  58,  58,  58,  58,  59,  59,  59,  60,  60,  60,  61,  61,  61,  61,  62,  62,  62,  62,  63,  63,  64,  64,  64,  65,  65,  65,  65,  65,  66,  66,  66,  67,  67,  67,  68,  68,  68,  69,  69,  69,  69,  70,  70,  70,  70,  70,  71,  72,  72,  72,  73,  73,  73,  73,  74,  74,  74,  74,  75,  75,  75,  75,  76,  76,  76,  77,  77,  77,  77,  78,  78,  78,  78,  79,  79,  79,  79,  79,  80,  80,  81,  81,  81,  82,  82,  82,  82,  83,  83,  83,  83,  84,  84,  85,  85,  85,  85,  86,  86,  86,  86,  86,  87,  87,  87,  87,  88,  88,  89,  89,  89,  89,  89,  90,  90,  90,  90,  90,  91,  91,  92,  92,  92,  93,  93,  93,  93,  94,  94,  94,  95,  95,  96,  96,  96,  96,  96,  97,  97,  97,  97,  97,  98,  98,  98,  98,  99,  100,  100,  100,  100,  101,  101,  101,  101,  102,  102,  102,  102,  103,  103,  104,  104,  104,  104,  104,  104,  105,  105,  106,  106,  106,  106,  107,  107,  108,  108,  108,  108,  109,  109,  110,  110,  110,  110,  110,  111,  111,  112,  112,  113,  113,  113,  113,  113,  114,  114,  114,  114,  115,  115,  116,  116,  116,  116,  117,  117,  117,  118,  118,  118,  119,  119,  119,  119,  120,  120,  121,  121,  121,  121,  121,  121,  122,  122,  122,  122,  123,  123,  123,  123,  124,  124,  125,  125,  125,  125,  126,  126,  126,  126,  127,  127,  127,  127,  127,  128];
const PE = {};
const RULINGS = [
  ['Special Skills', 'you choose four of the nine before you set out. Where the book offers you a Special Skill you have, the guide shows it as a choice; where a paragraph lists several, you may use only one'],
  ['Hours', 'the guide keeps count of the Hours from Professor Van Heldenghast’s lodgings. When they reach nine or more, it takes you to 75'],
  ['Reminders', 'the paragraphs the book tells you to note (Lugosh’s forge, Weathern Mill, the Shocker’s sewer) are offered as choices once you have them'],
  ['The Blood of Baron Milescu', 'after each battle you win while you carry it, the guide asks for the free Luck test and, if you are Unlucky, takes you to 49 and back'],
  ['The Skull of Mora Tao', 'once it has asked for your spirit and you have refused, you may not eat Provisions until you feed it the next time it asks'],
  ['Puzzles', 'where the book hides a paragraph number in a picture, the guide asks you for the number and takes you there']];
const FOGW = 'Fogwalker';
const MH = [[393, 'Craven Asylum'], [207, 'Malt Lane'], [64, 'Priestsgate: Alcham Lugosh’s forge', 'lugosh'], [93, 'Weathern Mill: Conrad Zaar', 'mill']];
const WARD = [[340, 'Kiennar’s Curiosity Shop'], [61, 'The Three Broken Fingers Tavern'], [334, 'The Shrine of Belthegor'], [10, 'Gustav Hollmann’s Chamber of Horrors'], [385, 'The Olde Gaol'], [245, 'Gallows Square']];
const SPELL = {1:335, 2:67, 3:242, 4:257, 5:356, 6:273};
const CABAL = [['Eviron the Landlady', 7, 7], ['Rat Man', 5, 6], ['Brician Warlord', 6, 5], ['Orc Stoat-Strangler', 8, 6], ['Dark Elf Warrior', 7, 6], ['Lizard Man', 8, 8]];
const SWORD = n => ({n:n || 'Sword', atk:0, dmg:2, sword:true, edge:true});
const sum = r => r.reduce((a, b) => a + b, 0);
const after300 = () => iff('f:wEsproc', to(188), to(300));
const fnx = {
  skPick(c){ const F = F0(c), have = SKK.filter(k => F[k]); if(have.length >= 4) return [note('Your Special Skills: ' + have.map(k => SKL[k]).join(', ') + '.')];
    return [ch(`Choose your Special Skills: ${4 - have.length} more to pick${have.length ? ' (so far: ' + have.map(k => SKL[k]).join(', ') + ')' : ''}.`, ...SKK.filter(k => !F[k]).map(k => [`${SKL[k]}: ${SKD[k]}`, [flag(k), fn('skPick')]]))]; },
  skGain(c){ const F = F0(c), L = SKK.filter(k => !F[k]); if(!L.length) return [note('You already have every Special Skill.')]; return [ch('Belthegor’s Gift: choose one more Special Skill.', ...L.map(k => [SKL[k], [flag(k), note(`You now have the ${SKL[k]} Special Skill.`)]]))]; },
  loseSk(c){ const F = F0(c), L = SKK.filter(k => F[k]); if(!L.length) return [note('You have no Special Skills left to lose.')]; return [ch('Cross one Special Skill of your choice off your Adventure Sheet.', ...L.map(k => [SKL[k], [unflag(k), note(`You can no longer use ${SKL[k]}.`)]]))]; },
  loseSkills(c, s, h){ const F = F0(c), L = SKK.filter(k => F[k]); for(const k of L) delete F[k]; h.say(c, L.length ? `You forget how to use your Special Skills: ${L.map(k => SKL[k]).join(', ')}.` : 'You have no Special Skills left.'); return []; },
  back(c, s, h){ const F = F0(c); F.hrs = num(F.hrs) + num(s.n); h.say(c, `Add ${s.n} Hour${num(s.n) === 1 ? '' : 's'}: ${F.hrs} in all.`); if(F.hrs >= 9) return [note(`Your Hours total ${F.hrs}: nine or more.`), to(75)]; return [to(200)]; },
  vh200(c, s, h){ const F = F0(c), o = [];
    if(!F.vh){ F.vh = 1; o.push(st(4, 'a sleep at Harbour Row'), prov(2), gold(30)); if(!c.sorW) o.push(fn('newSword')); o.push(note('Visit the six Ward locations, each once. Whenever you leave one, the guide adds its Hours and brings you back here; at nine Hours or more it takes you to 75.')); }
    else o.push(note(`Hours so far: ${num(F.hrs)} of 9.`));
    const L = WARD.filter(([n]) => !(c.path || []).includes(String(n)) && !(c.path || []).includes(n));
    if(!L.length) return o.concat([note('You have visited all six Ward locations.'), to(75)]);
    return o.concat([ch('Which Ward location will you visit?', ...L.map(([n, nm]) => [nm, n, '!seen:' + n]))]); },
  newSword(c, s, h){ if(!c.sorW){ c.sorW = SWORD('Sword'); h.say(c, 'You are given a sword.'); } return []; },
  hall(c){ const o = [['Big Laffs', 220, '!seen:220'], ['Nosh', 275, '!seen:275'], ['Big Trubbull', 287, '!seen:287'], ['Big Trubbull again, with the Brass Key', 287, ['seen:287', 'f:brass193', 'has:Brass Key', '!seen:77']], ['Fat Maggots', 117, '!seen:117'], ['Wipefeet', 58, '!seen:58']];
    return [ch('Five doors lead off the hall. Which will you open?', ...o)]; },
  mh(c, s){ const P = c.path || [], seen = n => P.includes(String(n)) || P.includes(n), F = F0(c), o = [];
    o.push(['Craven Asylum', 393, '!seen:393']);
    if(num(s.oct) === 23) o.push(['The Last Octopus', 23, ['!seen:23', '!seen:57']]);
    else if(num(s.oct) === 57) o.push(['The Last Octopus', 57, '!seen:57']);
    o.push(['Malt Lane', 207, '!seen:207'], ['Priestsgate: Alcham Lugosh’s forge (64, from your notes)', 64, ['f:lugosh', '!seen:64']], ['Weathern Mill (93, from your notes)', 93, ['f:mill', '!seen:93']]);
    const ok = o.filter(x => { const cs = [].concat(x[2]); return cs.every(k => { if(k.startsWith('!seen:')) return !seen(k.slice(6)); if(k.startsWith('f:')) return !!F[k.slice(2)]; return true; }); });
    if(!ok.length) return [note('There is nowhere left to go but the docks.'), to(57)];
    return [ch('Where will you go?', ...o)]; },
  cur(c, s){ const F = F0(c); if(!F.curse) return []; return [LK([note('Lucky: you choose as you please.')], [note('Unlucky: Belthegor’s Curse drives you to fight.'), to(s.to)], 'Belthegor’s Curse: Test your Luck')]; },
  plague(c){ return [fn('plagueR')]; },
  plagueR(c, s, h){ const r = h.roll(1); h.rec('The plague: one die (a 6 and you have caught it)', r, 6, 0, r[0] === 6 ? 'the plague' : 'safe'); if(r[0] === 6) return [end('dead', 'You have caught the plague from the Fogwalker.')]; h.say(c, `You roll ${r[0]}: you have not caught the plague.`); return []; },
  stDn(c, s, h){ const n = num(s.dn), r = h.roll(n), t = sum(r), ok = t <= num(c.st); h.rec(s.q || `${n} dice against your Stamina`, r, 6, 0, ok ? 'not over your Stamina' : 'over your Stamina'); h.say(c, `You roll ${t} against your Stamina of ${num(c.st)}.`); const p = ok ? s.y : s.n; if(p == null) return [end('dead', s.die || 'Your adventure ends here.')]; return Array.isArray(p) ? p : [to(p)]; },
  st2d(c, s, h){ return fnx.stDn(c, Object.assign({dn:2}, s), h); }, st3d(c, s, h){ return fnx.stDn(c, Object.assign({dn:3}, s), h); }, st4d(c, s, h){ return fnx.stDn(c, Object.assign({dn:4}, s), h); },
  brave(c, s, h){ const F = F0(c), r = h.roll(1); F.brave = r[0]; h.rec('One die: how many brave townsfolk go with you', r, 6, 0); h.say(c, `${r[0]} townsfolk follow you down the right-hand tunnel.`); return [to(144)]; },
  shock144(c){ return [fn('shockR')]; },
  shockR(c, s, h){ const F = F0(c), r = h.roll(1), n = r[0] + 1, b = num(F.brave), died = Math.min(b, n), left = n - died, alive = b - died; h.rec('One die plus 1: the shocks that assail your party', r, 6, 1); h.say(c, `${n} shocks: ${died} of your companions ${died === 1 ? 'is' : 'are'} frightened to death.`);
    const o = []; if(left){ o.push(lk(-left, `${left} shock${left === 1 ? '' : 's'}`), st(-3 * left, `${left} shock${left === 1 ? '' : 's'}`)); }
    o.push(note(alive ? `${alive} companion${alive === 1 ? '' : 's'} survive: +${alive} Skill for this battle.` : 'None of your companions survive.'), fight(foe('The Shocker', 9, 13), {skMod:alive, win:[fn('bloodChk'), to(156)]})); return o; },
  rob11(c, s, h){ const F = F0(c); F.rob = {inv:(c.inv || []).slice(), gold:num(c.gold), prov:num(c.prov), w:c.sorW}; c.inv = []; c.gold = 0; c.prov = 0; c.sorW = null; h.say(c, 'The rogues have taken everything: gold, Provisions, weapon and every item.'); return []; },
  fee(c, s){ const F = F0(c); F.fee = num(F.fee) + num(s.n); return []; },
  back85(c, s, h){ const F = F0(c); if(F.rob){ c.inv = (c.inv || []).concat(F.rob.inv); c.gold = num(c.gold) + F.rob.gold; c.prov = num(c.prov) + F.rob.prov; if(F.rob.w && !c.sorW) c.sorW = F.rob.w; delete F.rob; h.say(c, 'You take back everything they stole.'); }
    else if(num(F.fee)){ c.gold = num(c.gold) + num(F.fee); h.say(c, `You take back the ${F.fee} Gold Pieces they took from you.`); }
    delete F.fee; c.gold = num(c.gold) + 5; h.say(c, `Plus 5 Gold Pieces of their own. Gold ${c.gold}.`); return []; },
  bribe14(c, s, h){ const F = F0(c); F.bribe = Math.max(0, Math.min(num(F.bribe), num(c.gold))); h.say(c, `You offer ${F.bribe} Gold Piece${F.bribe === 1 ? '' : 's'}.`); return [to(37)]; },
  bribe37(c){ const F = F0(c); return [to(num(F.bribe) >= 14 ? 329 : 26)]; },
  payBribe(c, s, h){ const F = F0(c), n = Math.min(num(F.bribe), num(c.gold)); c.gold = num(c.gold) - n; delete F.bribe; h.say(c, `They take your ${n} Gold Pieces. Gold ${c.gold}.`); return []; },
  goldAll(c, s, h){ if(num(c.gold)) h.say(c, `You lose all your gold (${c.gold}).`); c.gold = 0; return []; },
  axe39(c, s, h){ if(!c.sorW){ c.sorW = {n:'Axe', atk:0, dmg:2, edge:true}; h.say(c, 'You have no weapon, so you take the axe.'); } return []; },
  words57(c){ const F = F0(c), n = ['wDarnoc', 'wKehsil', 'wRetsam', 'wRotkod'].filter(k => F[k]).length; return [note(`You have ${n} of the words ‘Darnoc’, ‘Kehsil’, ‘Retsam’ and ‘Rotkod’.`), to(n === 0 ? 399 : n <= 2 ? 343 : 8)]; },
  fog21(c){ const F = F0(c); if(F.bell) return [note('The bell keeps the Fogwalkers away: you face none.'), fn('fogDone')]; return [{t:'roll', d:'1d6', k:'fogN', q:'Roll one die: how many Fogwalkers stand in your way', tbl:[[1, 6, [fn('fogF')]]]}]; },
  fogF(c){ const F = F0(c); if(num(F.fogN) <= 0){ delete F.fogN; return [fn('fogDone')]; } const n = num(F.fogN); F.fogN = n - 1; return [note(`${n} Fogwalker${n === 1 ? '' : 's'} still stand${n === 1 ? 's' : ''} in your way.`), fight(foe(FOGW, 7, 8), {win:[fn('bloodChk'), fn('plague'), fn('fogF')], _p:1})]; },
  fogDone(c){ return [ch('You are through.', ['The bell-tower', 397], ['The door with the red cross', 48], ['The door with the rose-shaped handle', 158], ['The door beneath the wooden sign', 286])]; },
  price78(c){ return [fn('price78r')]; },
  price78r(c, s, h){ const F = F0(c), r = h.roll(1), n = r[0] + 1; F.p78 = n; h.rec('One die plus 1: Hollmann’s price', r, 6, 1); h.say(c, `Hollmann wants ${n} Gold Pieces for the shroud.`); const lv = iff('f:wCainam', to(295), [fn('back', {n:1})]);
    return [ch(`‘${n} Gold Pieces and it’s yours.’`, [`Pay ${n} Gold Pieces`, [{t:'pay', n}, to(198)], 'gold>=' + n], ['You cannot or will not pay: leave', [lv]])]; },
  win82(c, s, h){ const F = F0(c), n = F.allIn ? 22 : 12; delete F.allIn; c.gold = num(c.gold) + n; h.say(c, `You win ${n} Gold Pieces (your stake of two back and ${n - 2} more). Gold ${c.gold}.`); return []; },
  kiennar258(c){ return [ch('‘A Silver Cross for three Gold, a wooden stake for eight, or the pair for ten.’', ['Buy the pair for 10 Gold Pieces', [{t:'pay', n:10}, item('Silver Cross', 'Stake')], 'gold>=10'], ['Buy the Silver Cross for 3', [{t:'pay', n:3}, item('Silver Cross')], 'gold>=3'], ['Buy the stake for 8', [{t:'pay', n:8}, item('Stake')], 'gold>=8'], ['Buy nothing', []])]; },
  costume291(c){ return [ch('Room in your pack for one costume.', ['A Brician noble', item('Brician noble costume')], ['An Orc rogue', item('Orc rogue costume')], ['A Vampire', item('Vampire costume')])]; },
  oct399(c){ const o = []; if(hasI(c, 'Brician noble costume') && F0(c).sDisg) o.push(ch('Disguise yourself as a Brician noble before you go in?', ['Yes', [flag('disgBrician'), note('You are disguised as a Brician noble.')]], ['No', []]));
    o.push(ch('A heart-warming measure of Koszak for 2 Gold Pieces?', ['Buy one (4 Stamina)', [{t:'pay', n:2}, st(4, 'the Koszak')], 'gold>=2'], ['No', []])); return o; },
  lose309(c){ return [fn('lose309r')]; },
  lose309r(c, s, h){ const L = []; if(c.sorW && h.rul(c, 'r309') !== 'b') L.push(['w', c.sorW.n]); for(const x of inv(c)) L.push(['i', x]); if(num(c.prov)) L.push(['p', 'your Provisions']); if(num(c.gold)) L.push(['g', 'your gold']);
    if(!L.length){ h.say(c, 'You have nothing to lose.'); return []; } const r = h.roll(L.length); h.rec('One die for each item (a 5 or 6 and it is lost)', r, 6, 0); const lost = [];
    L.forEach(([k, n], i) => { if(r[i] >= 5){ lost.push(n); if(k === 'w') c.sorW = null; else if(k === 'i') h.dropItem(c, n); else if(k === 'p') c.prov = 0; else c.gold = 0; } });
    h.say(c, lost.length ? `Lost in the river: ${lost.join(', ')}.` : 'You have lost nothing.'); return []; },
  dummy119(c){ const u = F0(c).u375; delete F0(c).u375; if(u === 'c') return [note('You used Combat: you drop short of the dummy.'), to(399)]; if(u === 'a') return [{t:'stD', d:'1d6', q:'You used Acrobatics: one die from your Stamina', why:'the dummy’s blast'}, to(399)]; return [{t:'stD', d:'2d6', q:'You were Lucky: two dice from your Stamina', why:'the dummy’s blast'}, to(399)]; },
  st377(c, s, h){ const F = F0(c); if(F.j377){ delete F.j377; return [st(-2, 'the bruising drop')]; } return [note('Your Acrobatics land you without injury.')]; },
  pred91(c){ const o = {foeDmg:3, noDmg:1, rounds:2, after:43}; return [iff('f:sCombat', [note('Combat: +2 Skill on the narrow obelisk.'), fight(foe('Obisian Predator', 11, 99), Object.assign({skMod:2}, o))], fight(foe('Obisian Predator', 11, 99), o))]; },
  pred279(c){ return [note('Its metal skin cannot be hurt: rounds you win only parry its blows. Each round you lose costs 3 Stamina. At the end of each round the guide asks you to Test your Luck: Lucky, and the lightning comes.'), fight(foe('Obisian Predator', 11, 99), {foeDmg:3, noDmg:1, postRound:'pr279', win:[fn('bloodChk'), to(43)]})]; },
  pr279(c, st, f, r, H){ if(!r) return {label:'End of the round: Test your Luck', n:2}; const t = sum(r), ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); H.say(c, `${ok ? 'Lucky' : 'Unlucky'} (${t}). Luck ${c.lk}.`); if(ok) return {end:[to(43)]}; return null; },
  vbl(c){ return []; },
  gruul300(c, s, h){ const F = F0(c); if(F.nt == null){ F.noEat = 1; return [note('Gruul’s magic: you may not eat Provisions or restore your scores until he is done.'), fn('gN')]; } if(num(F.nt) <= 0){ delete F.noEat; delete F.nt; return [note('Gruul has no Notura left.'), to(30)]; } return [fn('gS')]; },
  gN(c, s, h){ const F = F0(c), r = h.roll(1); F.nt = r[0] + 6; h.rec('One die plus 6: Gruul’s Notura', r, 6, 6); h.say(c, `Gruul has ${F.nt} Notura.`); return [fn('gS')]; },
  gS(c, s, h){ const F = F0(c), r = h.roll(1); h.rec(`Gruul casts a spell (Notura ${num(F.nt)})`, r, 6, 0); return [to(SPELL[r[0]])]; },
  nt(c, s, h){ const F = F0(c); F.nt = num(F.nt) - num(s.n); h.say(c, `Gruul’s Notura −${s.n}: ${Math.max(0, F.nt)} left.`); return []; },
  notura0(c){ F0(c).nt = 0; return [note('Gruul’s remaining Notura is gone.')]; },
  spell67(c){ const o = [fn('nt', {n:5})]; if(hasI(c, 'Hand of Glory')) return o.concat([note('The Hand of Glory protects you from Gruul’s magic.'), after300()]); if(hasI(c, 'Wooden Hand')) return o.concat([to(217)]); return o.concat([flag('wRennur'), note('Write down ‘Rennur’.'), after300()]); },
  spell242(c){ const F = F0(c), o = [fn('nt', {n:4})]; if(!hasI(c, 'Blood of Baron Milescu')) return o.concat([fn('loseSkills'), after300()]); if(F.wRanneik) return o.concat([to(321)]); return o.concat([note('The Blood of Baron Milescu: the Skein of Undoing dissipates.'), after300()]); },
  spell257(c){ const o = [fn('nt', {n:3})]; if(hasI(c, 'Angevin Shroud')) return o.concat([note('The Angevin Shroud turns the lightning away.'), after300()]); return o.concat([st(-3, 'the bolt of energy'), after300()]); },
  spell273(c){ const o = [fn('nt', {n:1})]; if(hasI(c, 'Mask of Belthegor')) return o.concat([note('The Mask of Belthegor: the burning stops.'), after300()]); return o.concat([sk(-1, 'the Force Wall'), after300()]); },
  spell335(c){ const o = [fn('nt', {n:6})]; if(hasI(c, 'Skull of Mora Tao')) return o.concat([note('The Skull of Mora Tao: the black gel backs off.'), after300()]); return o.concat([end('dead', 'The black gel absorbs you.')]); },
  spell356(c){ const o = [fn('nt', {n:2})]; if(hasI(c, 'Chain of Argolis')) return o.concat([note('The Chain of Argolis: the Evil Eye has no effect.'), after300()]); return o.concat([lk(-1, 'the Evil Eye'), after300()]); },
  cabal237(c){ return [{t:'roll', d:'1d6', k:'cab', q:'Roll one die: how many Cabal members stand in your way', tbl:[[1, 6, [fn('cabF', {i:0})]]]}]; },
  cabF(c, s){ const F = F0(c), i = num(s.i), n = num(F.cab); if(i >= n){ delete F.cab; return [to(105)]; } const [nm, a, b] = CABAL[i]; return [note(`Opponent ${i + 1} of ${n}.`), fight(foe(nm, a, b), {win:[fn('bloodChk'), fn('cabF', {i:i + 1})]})]; },
  sheet361(c){ return [note('The printed sheet: look at the picture opposite paragraph 39 in your book (not the paragraph itself).')]; },
  pz(c, s){ if(s.key === 159) return [ch('The runes on the slab.', ['Turn to the paragraph the runes give you', [{t:'num', q:'Which paragraph do the runes give?', min:1, max:400, k:'_pz', goto:true, btn:'Turn to it', simAns:323}]], ['Remove the mask by force', 31], ['Go to meet your contact at Sanger’s Beacon', 380], ['Give up this part of the quest', [fn('back', {n:2})]])];
    return []; },
  pz345(c){ return [iff('f:p378', ch('Where to look for the Shocker?', ['Lead them to the sewer (378, from your notes)', 378], ['You aren’t sure', 73]), to(73))]; },
  lkBack104(c, s, h){ const F = F0(c); if(F._lk104){ delete F._lk104; c.lk = num(c.lk) + 1; h.say(c, `The curse lifts: Luck back to ${c.lk}.`); } return []; },
  rats104(c, st, f, H){ c.st = num(c.st) - 1; H.say(c, `The rats bite: −1 Stamina, ${Math.max(0, c.st)}.`); if(num(c.st) <= 0){ c.st = 0; return [end('dead', 'The rats and the Corpse Master finish you.')]; } },
  up270(c, st, f, H){ if(f._u === f.rnd) return; f._u = f.rnd; const L = f.last, x = f.foes[0]; if(L && L.t === 'wound' && x.st > 0){ x.skNow = (x.skNow != null ? x.skNow : num(x.sk)) + 1; H.say(c, `The skull feeds the warrior: Skill ${x.skNow}.`); } },
  brk302(c, st, f, H){ if(f._b === f.rnd) return; f._b = f.rnd; const x = f.foes[0], d = f.fd && f.fd[x.id]; if(d && d.length === 2 && d[0] === d[1] && c.sorW){ H.say(c, `A double ${d[0]}: the monster breaks your ${c.sorW.n}. −1 Skill when fighting without a weapon.`); c.sorW = null; } },
  drain(c, st, f, H){ if(f._d === f.rnd) return; f._d = f.rnd; const L = f.last; if(L && L.t === 'hit' && num(L.d) > 0){ c.st = num(c.st) + num(L.d); H.say(c, `The Notura flows into you: +${L.d} Stamina, ${c.st}.`); } },
  x3(c, st, f, r, H){ if(!r) return {label:'Roll the Jai-Hulud’s third die', n:1}; F0(c)._x3 = r[0]; H.say(c, `The Jai-Hulud’s third die: ${r[0]}.`); },
  x3fix(c, st, f, H){ if(f._x === f.rnd) return; f._x = f.rnd; const F = F0(c), x = f.foes[0], d = f.fd && f.fd[x.id], e = num(F._x3); delete F._x3; if(!d || !e || !f.as) return; const lo = Math.min(...d); if(e <= lo) return;
    const you = num(f.as.you), fa = num(f.as.them[x.id]), fa2 = fa - lo + e; f.as.them[x.id] = fa2; H.say(c, `Using his two highest dice, the Jai-Hulud’s Attack Strength is ${fa2}.`);
    const L = f.last; if(you > fa && fa2 >= you && L && L.t === 'hit'){ x.st += num(L.d); x.hits--; f.won--; f.wonRow = Math.max(0, f.wonRow - 1); f.last = null; if(fa2 === you){ H.say(c, `No harm done: your blow is parried. Jai-Hulud Stamina ${x.st}.`); return; } }
    if(fa2 > you && !(fa > you)){ c.st = num(c.st) - 2; x.wins++; f.lost++; f.lostRow++; f.wonRow = 0; f.last = {t:'wound', id:x.id, d:2}; H.say(c, `The Jai-Hulud wounds you: −2, Stamina ${Math.max(0, c.st)}.`); } },
  xv353(c, st, f, r, H){ if(!r) return {label:'Start of the round: Test your Luck (no Luck lost); Unlucky, the Xen-Viper escapes', n:2}; const t = sum(r); if(t > num(c.lk)){ H.say(c, `Unlucky (${t}): the Xen-Viper escapes.`); return [to(9)]; } H.say(c, `Lucky (${t}): she cannot get away.`); },
  mAll(c, st, f, H){ if(!F0(c).sCombat || f._m === f.rnd || !f.as || f.as.rnd !== f.rnd) return; f._m = f.rnd; const L = f.last, you = num(f.as.you), hit = [];
    for(const x of f.foes) if(x.st > 0 && f.as.them[x.id] != null && num(f.as.them[x.id]) < you && !(L && L.t === 'hit' && String(L.id) === String(x.id))){ x.st -= 2; hit.push(`${x.n} −2, Stamina ${Math.max(0, x.st)}`); }
    if(hit.length) H.say(c, `Combat: you also wound ${hit.join('; ')}.`); },
  bloodChk(c){ return hasI(c, 'Blood of Baron Milescu') ? [fn('bloodR')] : []; },
  bloodR(c, s, h){ const r = h.roll(2), t = sum(r), ok = t <= num(c.lk); h.rec('The Blood of Baron Milescu: Test your Luck (no Luck lost)', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); if(ok){ h.say(c, `Lucky (${t}): the phial is safe.`); return []; } h.say(c, `Unlucky (${t}): note this paragraph and turn to 49.`); return [{t:'call', to:'49'}]; },
  jewel(c, s, h){ const r = h.roll(2), t = sum(r), ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); h.rec('The Trephen Jewel: Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); if(ok) return [st(2, 'the Trephen Jewel')]; h.say(c, 'Unlucky: the jewel disappears.'); return [drop('Trephen Jewel')]; }
};
const fnDice = {plagueR:() => ['Roll one die: a 6 and you have caught the plague', 1, ''], stDn:(c, s) => [s.q || 'Roll against your Stamina', num(s.dn), `Stamina ${num(c.st)}`],
  st2d:(c, s) => [s.q || 'Two dice against your Stamina', 2, `Stamina ${num(c.st)}`], st3d:(c, s) => [s.q || 'Three dice against your Stamina', 3, `Stamina ${num(c.st)}`], st4d:(c, s) => [s.q || 'Four dice against your Stamina', 4, `Stamina ${num(c.st)}`],
  brave:() => ['One die: how many brave townsfolk go with you', 1, ''], shockR:() => ['One die plus 1: the shocks that assail your party', 1, ''], price78r:() => ['One die plus 1: Hollmann’s price for the shroud', 1, ''],
  lose309r:(c) => ['One die for each item: a 5 or 6 and it is lost', Math.max(1, (c.sorW ? 1 : 0) + inv(c).length + (num(c.prov) ? 1 : 0) + (num(c.gold) ? 1 : 0)), ''],
  gN:() => ['One die plus 6: Gruul’s Notura', 1, ''], gS:(c) => [`Gruul casts a spell (Notura ${num(F0(c).nt)})`, 1, '1: 335, 2: 67, 3: 242, 4: 257, 5: 356, 6: 273'],
  bloodR:(c) => ['The Blood of Baron Milescu: Test your Luck (no Luck lost)', 2, `Luck ${num(c.lk)}`], jewel:(c) => ['The Trephen Jewel: Test your Luck', 2, `Luck ${num(c.lk)}`]};
const NOEAT = c => { const F = F0(c); return F.noEat || F.hungry; };
const book0 = {id:'ff:48', sys:'ff', title:'Moonrunner', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, potion:false, gold0:0, prov0:5,
  rulings:[
    {k:'r190', q:'Paragraph 190: the Hand of Glory lowers your opponent’s Skill by 1, but “if fighting more than one opponent, you need deduct only the 1 Stamina point”.', why:'This can be read as: against several foes their Skill is not lowered.', a:'Against several foes, only your 1 Stamina is lost', b:'Against several foes, each foe is also at −1 Skill'},
    {k:'r309', q:'Paragraph 309: roll for each item on your Adventure Sheet.', why:'The book does not say whether your weapon counts as an item.', a:'Your weapon counts as an item', b:'Your weapon is not at risk'}],
  kit:[], weapon:'Sword',
  kitText:'A sword of finest steel; no armor; 2 dice + 12 Gold Pieces; a backpack with Provisions for 5 meals. You choose four Special Skills before you set out.',
  startLine:'Blackhaven, the dead of night: Guard Marshal Bennet’s room.',
  onRoll(c){ c.gold = 2 + Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6) + 12; c.prov = 5; c.inv = []; c.sorW = SWORD('Sword'); F0(c); },
  setupRows(c){ return [['Gold', String(num(c.gold))], ['Special Skills', 'you choose four at the start']]; },
  noWeapon(c){ return -1; },
  test(c, t){ const F = F0(c); if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  fightStart(c, st, f, h){ const F = F0(c);
    if(st.key === 'k104'){ F._lk104 = 1; c.lk = num(c.lk) - 1; h.say(c, `The Corpse Master’s curse: add 1 to each Luck roll in this battle (the guide shows your Luck 1 lower, ${c.lk}, until it is over).`); }
    if(hasI(c, 'Hand of Glory')){ c.st = num(c.st) - 1; h.say(c, `The Hand of Glory’s aura of sleep: −1 Stamina, ${c.st}${f.foes.length === 1 || (F.rul || {}).r190 === 'b' ? '; your opponent fights at −1 Skill' : ''}.`); } },
  fightAdj(c, st, kind, x, v, f){ if(kind === 'foe' && hasI(c, 'Hand of Glory') && f && (f.foes.length === 1 || ((c.sf || {}).rul || {}).r190 === 'b')) return v - 1; return v; },
  fightActs(c, st, f){ const A2 = [];
    if(f.rnd === 0 && hasI(c, 'Chain of Argolis') && !st.noChain){ const live = f.foes.filter(x => x.st > 0);
      for(const x of live) A2.push({label:`Bind ${x.n} with the Chain of Argolis (the chain is then gone)`, noRoll:1, run:(c, f, r, h) => { h.dropItem(c, 'Chain of Argolis'); x.st = 0; h.say(c, `The Chain of Argolis binds ${x.n}.`); if(!f.foes.some(y => y.st > 0)) return [].concat(st.win || st.after || []); return null; }}); }
    return A2; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const o = [];
    if(num(c.st) < num(c.stI) && num(c.prov) > 0 && !NOEAT(c)) o.push([`Eat a meal (up to 4 Stamina; ${num(c.prov)} left)`, [prov(-1), st(4, 'a meal')]]);
    if(F0(c).noEat) return o;
    if(hasI(c, 'Curative Potion') && (num(c.st) < num(c.stI) || num(c.lk) < num(c.lkI))) o.push(['Drink the Curative Potion (3 Stamina, 1 Luck)', [drop('Curative Potion'), st(3, 'the Curative Potion'), lk(1, 'the Curative Potion')]]);
    if(hasI(c, 'Restorative Fluid')) o.push(['Drink the Restorative Fluid (+1 Skill, current and Initial)', [drop('Restorative Fluid'), sk(1, 'the Restorative Fluid', {init:true})]]);
    if(hasI(c, 'Trephen Jewel') && num(c.st) < num(c.stI)) o.push(['Use the Trephen Jewel: Test your Luck (Lucky, 2 Stamina; Unlucky, it disappears)', [fn('jewel')]]);
    if(hasI(c, 'Angevin Shroud') && num(c.st) < num(c.stI)) o.push(['Drape the Angevin Shroud over yourself (Stamina to its Initial score; the shroud is then used up)', [drop('Angevin Shroud'), st(99, 'the Angevin Shroud')]]);
    if(hasI(c, 'Mask of Belthegor')) o.push(['Wear the Mask of Belthegor and claim Belthegor’s Gift (one more Special Skill; the mask is then gone)', [drop('Mask of Belthegor'), fn('skGain')]]);
    if(hasI(c, 'Hand of Glory')) o.push(['Get rid of the Hand of Glory', [drop('Hand of Glory')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = []; const t = SKK.filter(k => F[k]).map(k => SKL[k]); r.push(['Special Skills', t.length ? t.join(', ') : 'none yet']);
    if(F.vh) r.push(['Hours', `${num(F.hrs)} of 9`]); if(F.nt != null) r.push(['Gruul’s Notura', String(Math.max(0, num(F.nt)))]);
    const w = [['wCainam', 'Cainam'], ['wDaednu', 'Daednu'], ['wDarnoc', 'Darnoc'], ['wEsproc', 'Esproc'], ['wKehsil', 'Kehsil'], ['wQyann', 'Q’yann'], ['wRanneik', 'Ranneik'], ['wRednel', 'Rednel'], ['wRennur', 'Rennur'], ['wRetsam', 'Retsam'], ['wRotkod', 'Rotkod']].filter(([k]) => F[k]).map(([, n]) => n);
    if(w.length) r.push(['Words', w.join(', ')]);
    const n = []; if(F.lugosh) n.push('Lugosh’s forge, Priestsgate (64)'); if(F.mill) n.push('Weathern Mill (93)'); if(F.p378) n.push('the Shocker’s sewer (378)'); if(F.curse) n.push('Belthegor’s Curse'); if(F.warden) n.push('disguised as a warden'); if(F.disgBrician) n.push('disguised as a Brician noble'); if(F.disgOZ) n.push('disguised for Hope’s End'); if(F.freed) n.push('the inmates are freed'); if(F.bell) n.push('the bell keeps the Fogwalkers away'); if(F.millFire) n.push('the mill is on fire'); if(F.hungry) n.push('the skull is hungry: no meals until you feed it');
    if(n.length) r.push(['Notes', n.join('; ')]); if(!c.sorW) r.push(['No weapon', '−1 in battle']); return r; }
};
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
/* the hungry Skull of Mora Tao: refusing it sets the hunger, feeding it clears it */
for(const [n, ref] of [[106, 50], [206, 191], [263, 160], [288, 221]]){ const s = S[String(n)].s; const c0 = s.find(x => x && x.t === 'choose'); if(c0) for(const o of c0.o){ if(o[1].some(x => x && x.t === 'goto' && x.to === String(ref))) o[1].unshift(flag('hungry')); else o[1].unshift(unflag('hungry')); } }
/* every battle: Fogwalkers stay away once the bell has rung; Combat wounds every weaker foe; the Blood of Baron Milescu is checked after each battle won */
const walk = (arr, f) => { if(!Array.isArray(arr)) return; for(let i = 0; i < arr.length; i++){ const x = arr[i]; if(!x || typeof x !== 'object') continue; const r = f(x); if(r){ arr[i] = r; continue; } for(const k of ['y', 'n', 'win', 'lose', 'after', 'loseRowTo']) if(Array.isArray(x[k])) walk(x[k], f); if(x.t === 'choose') for(const o of x.o) walk(o[1], f); } };
for(const k of Object.keys(S)) walk(S[k].s, x => { if(x.t !== 'fight' || x._p) return null; x._p = 1;
  if(x.mode === 'all' && x.foes.length > 1 && !x.onRound) x.onRound = 'mAll';
  if(x.win && !['24', '187'].includes(k)) x.win.unshift(fn('bloodChk'));
  if(x.foes.length === 1 && x.foes[0].n === FOGW) return iff('f:bell', [note('The bell keeps the Fogwalker away: you face nothing.')].concat(x.win.filter(y => !(y.t === 'fn' && (y.f === 'bloodChk' || y.f === 'plague')))), [x]);
  return null; });
const T2M = {back:['200', '75'], vh200:['340', '61', '334', '10', '385', '245', '75'], hall:['220', '275', '287', '117', '58'], mh:['393', '23', '57', '207', '64', '93'], words57:['399', '343', '8'], bribe14:['37'], bribe37:['329', '26'],
  fog21:['397', '48', '158', '286'], fogF:['397', '48', '158', '286'], fogDone:['397', '48', '158', '286'], price78:['198', '295', '200', '75'], price78r:['198', '295', '200', '75'], dummy119:['399'], gruul300:['30', '335', '67', '242', '257', '356', '273'], gN:['335', '67', '242', '257', '356', '273'], gS:['335', '67', '242', '257', '356', '273'],
  spell67:['188', '300', '217'], spell242:['188', '300', '321'], spell257:['188', '300'], spell273:['188', '300'], spell335:['188', '300'], spell356:['188', '300'], cabal237:['105'], cabF:['105'], pz:['323', '31', '380', '200', '75'], pz345:['378', '73'], brave:['144'], shock144:['156'], shockR:['156'], pred91:['43'], pred279:['43'], bloodR:['49']};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'to']){ if(k === 'n' && x.y === undefined) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); }
    if(x.f === 'mh' && x.oct === 0) o.splice(o.indexOf('23'), 2); if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff48 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + ': ' + r[1] + '.')), fn('skPick'), to(1));
})();
