/* Deathtrap Equalizer Dungeon (Ken St. Andre, Flying Buffalo 1977), revised printing.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by guided.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = id => ({t:'goto', to:id});
const note = x => ({t:'note', x});
const end = kind => ({t:'end', kind});
const trip = {t:'trip'};
const back = {t:'back'};
const dead = [to('2B')];
const ch = (q, ...o) => ({t:'choose', q, o: o.map(x => [x[0], Array.isArray(x[1]) ? x[1] : [to(x[1])], x[2], x[3]])});
const iff = (test, pass, fail) => ({t:'if', test, pass: Array.isArray(pass)?pass:[to(pass)], fail: Array.isArray(fail)?fail:[to(fail)]});
const sr = (lvl, attr, pass, fail) => ({t:'sr', lvl, attr, pass: Array.isArray(pass)?pass:[to(pass)], fail: Array.isArray(fail)?fail:[to(fail)]});
const srx = (lvl, attr, o) => Object.assign({t:'srx', lvl, attr}, o);
const cast = (q, o) => Object.assign({t:'cast', q}, o);
const isSpell = (map, other) => ({t:'spellIs', map, else: other});
const hits = (n, armor) => ({t:'hits', n, armor: !!armor});
const ap = n => ({t:'ap', n});
const gold = n => ({t:'money', n, unit:'gp'});
const stat = (a, op, v, o) => Object.assign({t:'stat', a, op, v, perm:true}, o||{});
const item = (name, value, o) => Object.assign({t:'item', name, value}, o||{});
const perk = (k, name, note) => ({t:'perk', k, name, note});
const wpn = (w, note) => ({t:'wpn', w, note});
const flag = (k, v) => ({t:'setFlag', k, v});
const init = (k, v) => ({t:'initFlag', k, v});
const fight = o => Object.assign({t:'fight'}, o);
const light = (pass, fail) => ({t:'light', pass, fail});
const MAGIC = 'canCast';
const ATK = ['TTYF','BP','FP'];
const USW = {n:"Ursla's sword", d:3, a:0, magic:true, usword:true};
const giveSword = [{t:'wpn', w:USW, keep:true, note:'It takes as many hits for you as it deals, and your hits always count against the foe, even in a round you lose.'}];
const giveNeck = [perk('necklace', 'Bear-claw necklace', 'Halves the Strength cost of every spell you cast.')];
const purse = perk('purse', 'Magic purse', 'It holds 5 new gold pieces every dawn.');
/* 8F: a rogue or warrior-wizard chooses; a warrior gets the sword; a magic-user the necklace. */
const gifts = [purse,
  iff('warrior', giveSword, [iff('any:rogue|ww', [ch('Ursla offers you a choice of gift.', ['Her 3-dice sword', giveSword], ['The bear-claw necklace', giveNeck])], giveNeck)])];
/* 18D: you plunder all three gifts. */
const giftsAll = [purse, ...giveSword, ...giveNeck];
/* 24C: wizards may buy these only for resale, except Broadleaf. */
const revenge = [note('Ursla takes a more personal revenge: every attribute is halved and your Charisma drops to 1.'), {t:'allAttr', op:'half'}, stat('CHR','set',1), to('2C')];
const away = where => [ch(`You are sent to ${where}`, ['Play on in that book', [note('Carry this hero over to that book and play on from there.'), end('away')]], ['I do not have that book', revenge])];
const sword = (label, cost, w, sec, extra, wizOK) => [label, [{t:'lose', n:cost},
  ...(w ? (wizOK ? [{t:'wpn', w, keep:true}] : [iff('wizard', [item(w.n+' (for resale)', cost), note('A wizard cannot fight with it; you may sell it later.')], [{t:'wpn', w, keep:true}])]) : []),
  ...(extra||[]), note(`Read ${sec} in your book to learn about it.`), to('2C')], cost ? `gold>=${cost}` : null, cost ? cost+' gp' : 'free'];

const S = {
 'start': {s:[
   note('One hero at a time. Any type and level may enter. The minimum saving roll is always 5.'),
   iff('lion', [note('You take the Lion ring: every situation from 3A to 18A in turn.'), to('3A')], [{t:'sit'}])]},
 '2A': {s:[end('out')]},
 '2B': {s:[end('dead')]},
 '2C': {pass:true, s:[note('Your ring glows.'), trip]},
 '2D': {s:[{t:'roll', d:'1d6', q:'Ursla sends you into another universe: roll a die', tbl:{
   1:away('6B of Arena of Khazan, facing Ursla\u2019s sister. If you survive one fight you may leave the Arena.'),
   2:away('12A of Naked Doom. Take whatever rewards that dungeon offers.'),
   3:away('18C of Sewers of Oblivion, in a small red boat beside the demon Ignxx.'),
   4:[to('18A')],
   5:away('8A of Beyond the Silvered Pane, in darkness. Get out however you can.'),
   6:away('11E of City of Terrors, to fight in the arena. If you survive you may explore or leave the city.')}}]},

 '3A': {sit:3, s:[cast('A dark room. Make a light?', {only:['CE'], map:{CE:[to('10Bo')]}, opts:[['Make a light', [to('10B')]], ['Stay in the dark', [to('15B')]]]})]},
 '3B': {s:[isSpell({PP:[note('The Pentagram protects you.'), to('17B')]}, [note('It did not work.'), to('21B')])]},
 '3C': {s:[{t:'spellDmg', foe:'spider', name:'The spider', pass:[ap(50), to('2C')], fail:[srx(2,'LK',{pass:[note('You dodge its bite.'), to('8C')], fail:dead})]}]},
 '3D': {s:[ch('Attack her how?', ['With magic', [note('It did not work.'), to('11D')], MAGIC], ['With weapons', '10D'])]},
 '3E': {s:[ap(300), to('2C')]},
 '3F': {s:[cast('Fight the blood bat with a spell', {map:{TTYF:[to('22B')], BP:[to('22D')], FP:[to('22D')], PP:[to('22E')]}, else:[hits(80, true), to('30B')], any:[hits(80, true), to('30B')], noneLabel:'No spell left'})]},
 '4A': {sit:4, s:[cast('A square room strewn with bones.', {only:['HH'], map:{HH:[to('12B')]}, opts:[['Wait', [to('25B')]], ['Explore and examine the floor', [to('14B')]]]})]},
 '4B': {s:[cast('Vokal asks you to attack him.', {any:[to('18C')], opts:[['Do not fight him', [to('30A')]], ['Attack with the scimitar he gave you', [to('15F')]], ['Attack with your own weapon', [to('23E')]]]})]},
 '4C': {s:[cast('Make a light quickly', {only:['WOW'], map:{WOW:[to('11C')]}, opts:[['Strike a flame to a torch or lantern', [to('14D')], 'flame']], else:[to('17B')], noneLabel:'You have no way to make light'})]},
 '4D': {s:[isSpell({BP:[to('35E')], FP:[{t:'spellDmg', foe:'spider', name:'The spider', pass:[ap(50), to('2C')], fail:[to('8C')]}]}, [to('8C')])]},
 '4E': {s:[ap(100), to('10Bo')]},
 '4F': {s:[cast('The magic swords attack. Only magic can help.', {any:[to('25C')], else:dead, noneLabel:'Fight them with weapons'})]},
 '4G': {s:[end('dead')]},
 '5A': {sit:5, s:[sr(1,'LK','17B','4G')]},
 '5B': {s:[ch('Ursla invites you to stay.', ['Stay with her', '34F'], ['Say you are tired and would rather leave', '24F'])]},
 '5C': {s:[fight({name:'Haksum', con:10, dice:6, adds:15, ap:0, edged:true, win:[to('26B')]})]},
 '5D': {s:[fight({name:'Tavashtri', con:77, dice:8, adds:67, special:'tav', free1:true, magic:true, ap:0, win:[to('33A')]})]},
 '5E': {s:[iff('flag:coins>50', '26C', [ch('Your ring begins to glow.', ['Leave', '2C'], ['Gather more treasure', '11A'], ['Search for secret doors', '28A'])])]},
 '6A': {sit:6, s:[iff('CHR<=8', '20A', [cast('A lovely lady with two white bears.', {only:['HH'], map:{HH:[note('It did not work.'), to('6A')]}, opts:[['Attack her', [to('3D')]], ['Speak nicely and apologize', [to('19C')]]]})])]},
 '6B': {s:[cast('Cast any spell against the bats', {any:[to('8B')], else:[to('9C')], noneLabel:'Use weapons instead'})]},
 '6C': {s:[item('Bat-shaped emerald (weight 50)', 10000), init('bat', 100), ch('You have summoned the demon blood bat (MR 100).', ['Fight it with magic', '3F', MAGIC], ['Fight it with weapons', [fight({name:'Demon blood bat', flag:'bat', win:[to('12D')]})]])]},
 '6D': {s:[end('stone')]},
 '6E': {s:[sr(1,'LK','19D','2B')]},
 '6F': {s:[stat('CON','third',0,{perm:false}), to('6Fb')]},
 '6Fb': {s:[init('troll', 50), fight({name:'Troll', conFlag:'troll', dice:7, adds:20, ap:50, win:[to('2C')]})]},
 '7A': {sit:7, s:[flag('noMagic', true), ch('Haksum blocks the door.', ['Fight', '17D'], ['Surrender', '20B'])]},
 '7B': {pass:true, s:[note('It did not work.'), back]},
 '7C': {pass:true, s:[note('Nothing changes.'), back]},
 '7D': {s:[ap(75), ch('You may take the emerald if you wish.', ['Take it', [{t:'jewels', n:1}]], ['Leave it', []]), {t:'loseKit', k:'deluxe'}, ch('The door pops open, but your deluxe staff is gone.', ['Gather treasure', '11A'], ['Leave', '2C'], ['Go through the other secret door', '6D'])]},
 '7E': {s:[cast('Explore the well', {only:['OTII'], map:{OTII:[to('23D')]}, opts:[['Grope around with your hands', [to('25A')]]]})]},
 '8A': {sit:8, s:[cast('A night sky of stars, close enough to touch.', {only:['OMNI'], map:{OMNI:[to('23C')]}, opts:[['Make a light', [light([to('14E')], [])], 'light'], ['Step forward or walk away', [to('32C')]], ['Wait', [to('25E')]]]})]},
 '8B': {s:[isSpell({MP:[to('12D')], PP:[to('12D')]}, dead)]},
 '8C': {s:[init('spider', 50), cast('Fight the spider with a spell', {only:['TTYF','BP','FP','SMOG','PP'], map:{TTYF:[to('3C')], BP:[to('4D')], FP:[to('4D')], SMOG:[to('14C')], PP:[to('23A')]}, opts:[['Fight with weapons instead', [to('17C')]]]})]},
 '8D': {s:[ch('A small room with an emerald in a niche.', ['Go in', '29F'], ['Stay out', '30C'])]},
 '8E': {s:[to('4B')]},
 '8F': {s:[...gifts, ap(1000), to('2C')]},
 '9A': {sit:9, s:[{t:'allAttr', op:'set', v:20}, to('2C')]},
 '9B': {s:[sr(3,'IQ','30B','13D')]},
 '9C': {s:[init('bats', 80), fight({name:'Blood bats', flag:'bats', win:[to('12D')]})]},
 '9D': {s:[srx(1,'LK',{pass:[note('You slip away from Haksum.'), to('2C')], fail:[hits('2d6+12'), stat('CHR','subFlagHalf',0,{k:'lastHits'}), to('2C')]})]},
 '9F': {s:[ap(500), note("Vokal's scimitar is yours: one touch (1 hit) destroys any undead monster."), perk('vokal', 'Five yes/no questions per game', 'You may ask a game master five yes-or-no questions in other games.'), to('2C')]},
 '10A': {sit:10, s:[ch("Weland's Sword Shoppe.", ['Buy a magic sword', '24C'], ['Out the back door into an adventure', '3A'], ['Attack Aloishius', '31B'])]},
 '10B': {s:[light([to('10Bo')], [to('15B')])]},
 '10Bo': {s:[iff('flag:trapped', [note('The door is gone. You must get the emerald or starve.')], []),
   cast('A pit full of spears, with a bat-shaped emerald above it.', {only:['FLY'], map:{FLY:[to('22A')]}, opts:[['Examine the walls and floor', [flag('walls', true), to('19A')], '!flag:walls'], ['Lasso or net the jewel with your rope', [to('21A')], 'kit:rope'], ['Do nothing', [iff('flag:trapped', [note('You starve to death.'), end('dead')], [to('7C')])]]]})]},
 '10C': {s:[ch('Haksum begs for his life.', ['Kill him', '26B'], ['Take the 100 gp ransom', [gold(100), to('2C')]])]},
 '10D': {s:[{t:'roll', d:'daro', q:"Roll two dice for Ursla (doubles add and roll again)", ranges:[[2,6,[note('You took her by surprise.'), to('16D')]],[7,99,[note('The weapons fly out of your hands.'), to('21C')]]]}]},
 '10E': {s:[ch('A loose stone under the moss.', ['See what is there', '32E'], ['Leave it and climb', '25Ab'])]},
 '11A': {sit:11, s:[flag('noMagic', true), ch('A room carpeted with coins. No spell works here.',
   ['Gather coins', [{t:'num', q:'How many gold pieces do you pick up?', k:'coins', sum:true, money:true, min:0, max:5000, quick:[20,50,100,500], btn:'Pick them up', say:'You pick up', then:[to('5E')]}]],
   ['Search for a secret door', '28A'], ['Open the secret door you found (east wall)', '6D', 'flag:door27'])]},
 '11B': {s:[ch('Something in the dark attacks.', ['Fight with magic', [cast('Which spell?', {any:[to('3B')], else:[to('11B')], noneLabel:'Back'})], MAGIC], ['Flail blindly with weapons', [fight({name:'The thing in the dark', mr:50, special:'blind', ap:150, win:[to('2C')]})]])]},
 '11C': {s:[to('13C')]},
 '11D': {s:[end('dead')]},
 '11E': {s:[ch('You are safe for now. Apologize and go:', ['Back to the start', '2C'], ['To 4A', '4A'])]},
 '11F': {s:[ch('She offers you one of three things.', ['5 more IQ', [stat('IQ','add',5), to('2C')]], ['A charm against 30 non-magical hits', [perk('charm30', 'Charm against non-magical hits', 'Wards off 30 non-magical combat hits.'), to('2C')]], ['Make love to her', '35D'])]},
 '12A': {sit:12, s:[ch('The bottom of a well, knee-deep in water.', ['Explore', '7E'], ['Get out of this hole', '27C'])]},
 '12B': {s:[flag('invis', true), note('You are invisible in this room: monsters get half their combat roll against you.'), to('4A')]},
 '12C': {s:[cast('You roll away in the dark.', {only:['CE'], map:{CE:[to('13C')]}, opts:[['Fight blindly', [to('11B')]], ['Make a light', [to('4C')]]]})]},
 '12D': {s:[ch('A door.', ['Go through', '19B'], ['Stay', '21B'])]},
 '12E': {s:[note('Not even a cat could see in here. The spell is wasted.'), to('15A')]},
 '13A': {sit:13, s:[iff('magicUser', '8E', '4B')]},
 '13B': {s:[end('dead')]},
 '13C': {s:[init('spider', 50), ch('A black widow spider (MR 50) blocks the way out.', ['Fight with magic', '8C', MAGIC], ['Fight with weapons', '17C'], ['Set the webs on fire', '35E', 'flame'])]},
 '13D': {s:[init('bats', 80), ch('Eight blood bats swoop in.', ['Fight with magic', '6B', MAGIC], ['Fight with weapons', '9C'])]},
 '13E': {s:[flag('tav2', true), note('Tavashtri rises again, twice as strong.'), to('5D')]},
 '14A': {sit:14, s:[ch('The Tin Trader offers to swap weapons.', ['Agree to trade', '34B', '!naked'], ['Refuse', '29B'], ['Attack him', '36B'])]},
 '14B': {s:[ch('Coins among the bones, and a crawl passage.', ['Gather coins', '26A'], ['Wait with weapons ready', '27B'], ['Crawl into the passage', '21D'])]},
 '14C': {s:[flag('spider', 25), stat('ST','half',0,{perm:false, trip:true}), stat('CON','half',0,{perm:false, trip:true}), to('8C')]},
 '14D': {s:[iff('DEX>=13', '13C', '4G')]},
 '14E': {s:[stat('CON','sub',4,{max:true}), stat('DEX','half'), to('29C')]},
 '15A': {sit:15, s:[cast('A totally dark room.', {only:['CE'], map:{CE:[to('12E')]}, opts:[['Make a light', [light([to('29D')], [])], 'light'], ['Grope around in the dark', [to('33C')]], ['Do nothing', [to('7C')]]]})]},
 '15B': {s:[ch('You stay in the dark.', ['Change your mind and make a light', '10B'], ['Sit tight', '7C'], ['Explore in the dark', [sr(1,'LK','20C',[note('You fall into the pit in the middle of the room.'), to('2B')])]])]},
 '15C': {s:[ch('109 gold pieces among the bones.', ['Take them', [gold(109)]], ['Leave them', []]), to('2C')]},
 '15D': {s:[ch('A hidden door in the far wall.', ['Open it', '13D'], ['Leave it', '10Bo'])]},
 '15E': {s:[sr(3,'LK','32B','2B')]},
 '15F': {s:[{t:'wpn', w:{n:"Vokal's scimitar", d:4, a:0, magic:true}, keep:true}, fight({name:'Vokal', con:100, dice:4, adds:22, ap:0, edged:true, win:[to('9F')]})]},
 '16A': {sit:16, s:[iff(['armor','bigWeapon'], '24E', '31E')]},
 '16B': {s:[srx(2,'LK',{pass:[ch('She misses you.', ['Fly away', '2C'], ['Land and fight her', '25D'])], fail:[hits(30, true), to('25D')]})]},
 '16C': {s:[sr(2,'LK',[sr(2,'CON','19F','36F')], dead)]},
 '16D': {s:[{t:'if', test:'rul:bears:a', pass:[note('You fight both bears at once.'), fight({name:'Two white bears', foes:[{mr:94},{mr:94}], win:[to('18D')]})], fail:[note('You fight the two bears one at a time.'), fight({name:'First white bear', mr:94, win:[fight({name:'Second white bear', mr:94, win:[to('18D')]})]})]}]},
 '16E': {s:[sr(2,'LK','4A','2B')]},
 '17A': {sit:17, s:[ch('Your ideal mate sits before you.', ['Make love', '35D'], ['Attack', '32F'], ['Talk', '11F'])]},
 '17B': {s:[cast('Something hairy brushes past you in the dark.', {only:['CE'], map:{CE:[to('13C')]}, opts:[['Fight blindly', [to('11B')]], ['Drop and roll away', [to('12C')]], ['Make a light quickly', [to('4C')]]]})]},
 '17C': {s:[init('spider', 50), note('Now you can see: your blows do double damage, but if it beats your roll by 10 you are bitten.'), fight({name:'Black widow', flag:'spider', special:'widow', ap:50, win:[to('2C')]})]},
 '17D': {s:[ch('Fight Haksum how?', ['With weapons', '5C'], ['With magic (he said it would not work)', '24B'])]},
 '17E': {s:[stat('ST','add',7), stat('LK','mul',2), stat('DEX','mul',2), item('Enchanted diamond', 1000), {t:'wpn', w:{n:'Diamond hand', d:4, a:0, magic:true}, keep:true, note:'Your hand glows like a star and is a 4-die enchanted weapon at close quarters.'}, ap(1000), to('2C')]},
 '18A': {sit:18, s:[ch('Tavashtri the gargoyle waits.', ['Attack', '5D'], ['Stand there in fear', '7C'])]},
 '18B': {s:[cast('Fight the apes with a spell', {only:['TTYF','BP','FP','HH','MP'], map:{TTYF:[to('28C')], BP:[to('33B')], FP:[to('33B')], HH:[to('29A')], MP:[to('30D')]}, else:[note('No spell that works: the apes kill you.'), to('2B')], noneLabel:'No spell that helps'})]},
 '18C': {s:[hits(29, true), to('15F')]},
 '18D': {s:[ch('Your ring is glowing, but you may plunder Ursla\'s house first.', ['Plunder it', [gold(500), ...giftsAll, {t:'treasures', n:3}]], ['Leave at once', []]), to('2C')]},
 '19A': {s:[iff('LK>=12', '15D', [cast('Examine the walls', {only:['OTII'], map:{OTII:[to('15D')]}, opts:[['Go back to the pit', [to('10Bo')]]]})])]},
 '19B': {s:[to('2C')]},
 '19C': {s:[srx(1,'CHR',{pass:[iff('female','22F','5B')], fail:[to('20A')]})]},
 '19D': {s:[item('Ruby', 300), item('Black pearl', 500), perk('pearl', 'Black pearl', 'Lets you see in the dark.'), ch('There are also 27 semi-magical copper pieces.', ['Leave the coppers', '2C'], ['Take them', '24A'])]},
 '19E': {s:[iff('IQ>=16', '7D', '24D')]},
 '19F': {s:[{t:'jewels', flag:'stones'}, to('2C')]},
 '20A': {s:[ch('Ursla demands your money and weapons.', ['Attack her', '3D'], ['Comply', [{t:'loseGear', money:true, weapon:true}, to('2C')]])]},
 '20B': {s:[ch('Haksum wants everything on the table.', ['Rebel and attack', '17D'], ['Comply', [{t:'loseGear', money:true, weapon:true, armor:true, finds:true}, to('23B')]])]},
 '20C': {s:[ch('The edge of a pit. A voice tells you to make a light.', ['Make a light', '10B'], ['Stay in the dark', '4E'])]},
 '20F': {s:[srx(3,'CON',{pass:[iff(MAGIC, [cast('One chance: which spell?', {any:[to('34D')], else:[to('36E')], noneLabel:'No spell'})], [to('36E')])], fail:dead})]},
 '21A': {s:[{t:'lasso', win:'6C', quit:'10Bo'}]},
 '21B': {s:[flag('trapped', true), to('10Bo')]},
 '21C': {s:[hits(255), to('2B')]},
 '21D': {s:[end('dead')]},
 '21E': {s:[srx(1,'LK',{pass:[to('25A')], fail:[{t:'marginHit'}, stat('ST','sub',3,{perm:false}), to('25A')]})]},
 '22A': {s:[ch('You sense operational magic on the jewel.', ["Don't touch it", '10Bo'], ['Take the jewel', '9B'])]},
 '22B': {s:[{t:'spellDmg', foe:'bat', name:'The bat', pass:[ap(100), to('2C')], fail:[{t:'foeHits', foe:'bat', name:'The bat'}, to('3F')]}]},
 '22C': {s:[stat('ST','add',7), {t:'wpn', w:{n:'Diamond hand', d:4, a:0, magic:true}, keep:true, note:'Your hand glows in the dark and is a 4-die enchanted weapon.'}, ap(800), to('2C')]},
 '22D': {s:[{t:'spellDmg', foe:'bat', name:'The bat', pass:[ap(100), to('2C')], fail:[note('It shies off without hurting you.'), to('3F')]}]},
 '22E': {s:[note('The Pentagram holds the bat off for two turns.'), to('3F')]},
 '22F': {s:[{t:'roll', d:'daro', q:'Tell Ursla your tale: roll two dice (doubles add and roll again)', ranges:[[2,8,[end('pig')]],[9,11,[ap(500), to('2C')]],[12,999,[to('8F')]]]}]},
 '23A': {s:[note('The Pentagram gives you two turns of relief.'), to('8C')]},
 '23B': {s:[iff('CHR<=8', [note('He kicks you out.'), to('2C')], '9D')]},
 '23C': {s:[ch('A voice chants about reaching for a star.', ['Grab a star', '31A'], ['Leave it', '8A'])]},
 '23D': {s:[ch('Two things glow under the moss.', ['Climb out by the holds', '25Ab'], ['See what is behind the loose stone', '32E'])]},
 '23E': {s:[{t:'loseGear', weapon:true}, hits(29, true), to('15F')]},
 '24A': {s:[perk('pennies', 'Indian Head pennies', 'A wizard may trade each one for a spell (1st to 7th level) at the Wizards\u2019 Guild.'), to('2C')]},
 '24B': {s:[cast('Which spell do you try on Haksum?', {any:[to('28B')], else:[to('5C')], noneLabel:'Fight with weapons instead'})]},
 '24C': {s:[ch('Pick one sword and pay for it.',
   sword('Caliburn', 10, {n:'Caliburn', d:4, a:0, magic:true, explode:true, oneFight:true}, '26E'),
   sword('Bloodlover', 20, {n:'Bloodlover', d:3, a:0, magic:true, blood:true, iqDrain:1, cursed:true}, '27E'),
   sword('Glitterglint', 30, {n:'Glitterglint', d:2, a:0, brk:{lvl:1, attr:'LK'}}, '28E'),
   sword('The Nothing Sword', 40, {n:'Nothing Sword', d:2, a:0, magic:true, noTTYF:true}, '29E'),
   sword('Oiving', 50, {n:'Oiving', d:6, a:0, magic:true, heal:3, brk:{lvl:2, attr:'LK', after:3}}, '30E'),
   [...sword('Broadleaf (wizards only)', 60, {n:'Broadleaf', d:6, a:0, magic:true, brk:{lvl:1, attr:'LK', edged:true}}, '18E', null, true).slice(0,2), ['gold>=60','wizard'], '60 gp'],
   sword('Yuurrk', 0, null, '20E', [perk('yuurrk', 'Yuurrk', 'Absorbs up to 100 non-magical hits a combat turn while you wear it.')]))]},
 '24D': {s:[end('dead')]},
 '24E': {s:[note('You must let go of any weapon larger than a dagger.'), iff('bigWeapon', [{t:'loseGear', weapon:true}], []), srx(1,'DEX',{pass:[{t:'loseGear', armor:true}, to('36C')], fail:dead})]},
 '24F': {s:[to('2D')]},
 '25A': {s:[sr(1,'LK','10E','25Ab')]},
 '25Ab': {s:[{t:'climb', fall:'21E', top:'35A'}]},
 '25B': {s:[init('apes', 3), ch('Three carnivorous apes crawl in (MR 25 each).', ['Fight with magic', '18B', MAGIC], ['Fight with weapons', '33B'])]},
 '25C': {s:[isSpell({PP:[to('11E')], CF:[to('15E')]}, dead)]},
 '25D': {s:[init('troll', 50), ch('The troll swings her club.', ['Defend yourself with magic', '36A', MAGIC], ['Fight with weapons', '6F'])]},
 '25E': {s:[ch('A voice whispers: walk forward, or reach for a star.', ['Walk forward', '32C'], ['Reach for a star', '31A'])]},
 '25F': {s:[{t:'num', q:'Sharp stones on the bottom. How many do you take (0 to 10)?', k:'stones', min:0, max:10, quick:[0,3,5,10], btn:'Take them', say:'You take', then:[
   iff('prev:34D', [ch('The current pulls along the bottom.', ['Find the air pocket again (L2 saving roll on Luck)', [srx(2,'LK',{pass:[to('34D')], fail:[note('You cannot find it in the dark.'), to('25F')]})]], ['Go with the current', '16C'], ['Swim for the surface', '20F'], ['Swim against the current', '36E'])],
     [ch('The current pulls along the bottom.', ['Go with the current', '16C'], ['Swim for the surface', '20F'], ['Swim against the current', '36E'])])]}]},
 '26A': {s:[gold(72), init('apes', 3), ch('Three ape-demons appear.', ['Fight with magic', '18B', MAGIC], ['Fight with weapons', '33B'])]},
 '26B': {s:[ap(37), ch('Haksum is dead.', ['Leave', '2C'], ['Search his room', '6E'])]},
 '26C': {s:[fight({name:'Giant', con:50, dice:12, adds:38, special:'dodgeSR', ap:200, win:[{t:'num', q:'Take as much gold or silver as you can carry. How many gold pieces?', k:'giantGold', money:true, min:0, max:20000, quick:[100,500,1000,2000], btn:'Take it', say:'You take', then:[to('2C')]}]})]},
 '26D': {s:[isSpell({FLY:[to('16B')]}, [note('The spell does nothing; you must climb.'), to('25Ab')])]},
 '27A': {s:[flag('door27', true), ch('A secret door, and a sign: "49 is safe."', ['Open the door and leave', '6D'], ['Pick up coins', '11A'])]},
 '27B': {s:[init('apes', 3), iff('wpn3', [{t:'ambush', n:3, win:'15C', magic:'18B', fight:'33B'}], [note('You have no weapon of 3 dice or more for an ambush.'), to('33B')])]},
 '27C': {s:[iff(MAGIC, [cast('Which spell gets you out?', {any:[to('26D')], else:[to('7E')], noneLabel:'Look for another way'})], [to('7E')])]},
 '27D': {s:[cast('Sneak past invisibly', {only:['HH'], map:{HH:[to('32A')]}, else:[back], noneLabel:'You need another idea'})]},
 '28A': {s:[{t:'srmax', attr:'LK', tbl:{0:[to('11A')], 1:[to('27A')], 2:[to('30C')], 3:[to('31F')]}}]},
 '28B': {s:[isSpell({HH:[to('10C')], TTYF:[to('26B')], FP:[to('26B')], BP:[to('26B')]}, [note('Haksum is immune to that.'), srx(2,'LK',{pass:[], fail:[hits(20, true)]}), to('5C')])]},
 '28C': {s:[srx(3,'LK',{pass:[], fail:[hits(40, true)]}), to('18B')]},
 '28D': {s:[{t:'coins', then:'2C', chart:[[1000,32,47,145,366,225],[82,800,333,579,1,1515],[99,71,600,9,13,111],[127,26,818,400,271,604],[8,144,1066,1903,300,53],[56,4,666,1492,446,500]]}]},
 '28E': {s:[to('2A')]},
 '29A': {s:[{t:'hh', win:'15C', fail:'2B'}]},
 '29B': {s:[note('You are a living tin statue now; nothing can undo it.'), stat('ST','mul',1/4), stat('CON','mul',1/4,{max:true}), to('3E')]},
 '29C': {s:[sr(1,'LK','2C','32C')]},
 '29D': {s:[end('tiger')]},
 '29F': {s:[iff('deluxe', '19E', '24D')]},
 '30A': {s:[{t:'allAttr', op:'half'}, to('2C')]},
 '30B': {s:[item('Bat-shaped emerald (weight 50)', 10000), init('bat', 100), note('You must fight the demon blood bat with magic.'), to('3F')]},
 '30C': {s:[ch('Two secret doors.', ['Open the east door', '6D'], ['Open the west door', '8D'], ['Open neither', '11A'])]},
 '30D': {s:[ch('The apes gibber in a corner.', ['Explore the room', '15C'], ['Leave the way they came', '2C'], ['Attack them', '34A'])]},
 '31A': {s:[srx(2,'ST',{pass:[to('17E')], bigMiss:[note('The pain is too much.'), to('2B')], fail:[to('22C')]})]},
 '31B': {s:[ch('A dozen magic swords rise to attack you.', ['Fight them', '4F'], ['Throw down your weapons and apologize', [{t:'loseGear', weapon:true}, sr(3,'LK','4A','4F')]])]},
 '31C': {s:[{t:'spellDmg', foe:'troll', name:'The troll', pass:[ap(50), to('2C')], fail:[hits(41, true), to('36A')]}]},
 '31D': {s:[ch('Coins among the bones at the bottom of the shaft.', ['Leave without touching them', '2C'], ['Pick some up', [{t:'num', q:'How many coins do you pick up?', k:'coins', min:1, max:2000, quick:[10,49,100,500], btn:'Pick them up', say:'You pick up', then:[{t:'coins', then:'2C', chart:[[1000,32,47,145,366,225],[82,800,333,579,1,1515],[99,71,600,9,13,111],[127,26,818,400,271,604],[8,144,1066,1903,300,53],[56,4,666,1492,446,500]]}]}]])]},
 '31E': {s:[ch('Which way do you swim?', ['Up', '20F'], ['Down', '25F'], ['Sideways', '36D'])]},
 '31F': {s:[ch('Two secret doors, and a very bad feeling.', ['Open the east door', '6D'], ['Open the west door', '8D'], ['Open neither', '11A'])]},
 '32A': {s:[note('You get past the troll.'), to('2C')]},
 '32B': {s:[to('10A')]},
 '32C': {s:[end('dead')]},
 '32D': {s:[{t:'spellDmg', foe:'troll', name:'The troll', pass:[ap(50), to('2C')], fail:[hits(41, true), to('36A')]}]},
 '32E': {s:[item('Mithril statuette', 1000), cast('The statuette has a spell on it. Omni-Eye it, climb, or cast a spell to get out.', {map:{OMNI:[to('33D')]}, any:[to('26D')], opts:[['Climb out', [to('25Ab')]]]})]},
 '32F': {s:[end('dead')]},
 '33A': {s:[ap(1920), perk('reincarnation', 'One reincarnation', 'If slain, you return in a new body with the same IQ, memory and experience.'), ch('You may also take the block of mithril (1000 gp).', ['Take it', [item('Mithril block', 1000)]], ['Leave it', []]), ch('A trapdoor beneath the mithril.', ['Go through it', '2C'], ['Stay', '13E'])]},
 '33B': {s:[init('apes', 3), fight({name:'Apes', mr:25, nFlag:'apes', n:3, win:[to('15C')]})]},
 '33C': {s:[srx(1,'CON',{pass:[ch('A shaft with an iron ladder.', ['Make a light', [light([to('29D')], [to('31D')])], 'light'], ['Climb down the ladder', '31D'])], fail:[to('13B')]})]},
 '33D': {s:[note('The statuette warns of a troll outside the well.'), to('35B')]},
 '34A': {s:[ap(75), to('15C')]},
 '34B': {s:[{t:'tinSwap'}, to('3E')]},
 '34C': {s:[init('troll', 50), cast('Finish the stunned troll with a killing spell?', {only:ATK, any:[{t:'spellDmg', foe:'troll', name:'The troll', pass:[ap(50)], fail:[ap(25)]}, to('2C')], else:[ap(25), to('2C')], noneLabel:'Leave her'})]},
 '34D': {s:[isSpell({SY:[ch('You pop up into air.', ['Leave', '2C'], ['Swim down to explore the bottom', '25F'])]}, dead)]},
 '34E': {s:[srx(2,'CHR',{pass:[to('36G')], fail:[{t:'pick', q:'Double any two of your attributes', n:2, op:'double'}, item('Gold ring that leaves another behind', 10), ch('The deity is pleased.', ['Make love again', '36G'], ['That is enough', '2C'])]})]},
 '34F': {s:[{t:'roll', d:'daro', q:'Roll two dice for your bedroom performance (doubles add and roll again)', ranges:[[2,8,[end('lizard')]],[9,11,[ap(500), to('2C')]],[12,999,[to('8F')]]]}]},
 '35A': {s:[sr(2,'LK','25D','2B')]},
 '35B': {s:[note('This printing sends a fight to 26D, a Fly Me paragraph; the Deluxe edition corrects it to the troll fight at 6F without the opening blow. The app follows the correction.'), ch('The troll waits outside.', ['Fight it', '6Fb'], ['Sneak past', '27D'])]},
 '35C': {s:[flag('invis', true), srx(1,'LK',{pass:[note('The troll misses you.')], fail:[hits(20, true)]}), to('36A')]},
 '35D': {s:[srx(1,'CON',{pass:[ch('Add 10 to which?', ['Strength', [stat('ST','add',10)]], ['Constitution', [stat('CON','add',10,{max:true})]]), ch('The deity of love is pleased.', ['Make love again', '34E'], ['That is enough', '2C'])], fail:[ch('Add 5 to which?', ['Strength', [stat('ST','add',5)]], ['Constitution', [stat('CON','add',5,{max:true})]]), to('2C')]})]},
 '35E': {s:[ap(50), srx(3,'CON',{pass:[stat('ST','set',50), stat('CON','add',5,{max:true}), to('2C')], bigMiss:dead, fail:[{t:'marginHit'}, to('2C')]})]},
 '36A': {s:[init('troll', 50), cast('Only a few spells make sense against her.', {only:['TTYF','BP','FP','MP','HH'], map:{TTYF:[to('31C')], BP:[to('32D')], FP:[to('32D')], MP:[to('34C')], HH:[to('35C')]}, else:dead, noneLabel:'Another spell'})]},
 '36B': {s:[stat('IQ','sub',3), stat('CHR','sub',3), to('3E')]},
 '36C': {s:[to('25F')]},
 '36D': {s:[sr(2,'CON',[ch('Still a little air.', ['Swim up', '20F'], ['Swim down', '25F'])], dead)]},
 '36E': {s:[end('fish')]},
 '36F': {s:[stat('CON','half',0,{max:true}), stat('IQ','sub',3), flag('stones', 0), note('A fisherman pulls you out; he keeps any stones you picked up.'), to('2C')]},
 '36G': {s:[end('love')]}
};

window.BOOKS.ded = {
  id:'tt:2', title:'Deathtrap Equalizer Dungeon', sys:'tt', S, start:'start', rulings:[{k:'bears', q:'The two white bears (section 16D)', a:'Both bears fight you at once, as monsters together do in the rules', b:'You fight one bear, then the other', why:'The book says only that you must fight two bears to a finish.'}],
  placeName: id => ({'3A':'Dark room','4A':'Bone room','5A':'Dark room','6A':"Ursla's boudoir",'7A':"Haksum's room",'8A':'Starry dark','9A':'Equalizer Room','10A':"Weland's shop",'11A':'Treasure room','12A':'The well','13A':"Vokal's hall",'14A':'Tin Trader','15A':'Dark room','16A':'Underwater','17A':'Ideal mate','18A':'Gargoyle room'})[id] || '',
  sectionLabel: id => id==='start' ? 'Introduction' : id.replace(/o$/,'').replace(/b$/,''),
  pdfPages:[44],
  pdfHint:'This guide follows the revised printing (44 pages): choose "02 - Deathtrap Equalizer Dungeon - later printing.pdf". The first printing numbers its sections differently.',
  pdfPage: id => id==='start' ? 5 : (parseInt(id,10)+4),
  startLine:'Umslopagaas hands you a ring.', enterLabel:'Take the ring and step in',
  rules:{ trips:true, tripAP:{frog:100, lion:10000}, apForGold:true, repeat:true,
    setup:{ steps:['roll','name','class','arm','go'], types:true,
      supplies:[['torch','Torch',1],['lantern','Lantern',5],['rope','Rope, 50 feet',2]],
      readyNote:'Saving rolls here use many attributes. Each situation counts as one turn; lost Constitution does not come back until you leave.' } },
  tips:[
    'Take the Frog ring for one random situation, or the Lion ring to face all 16 in a row.',
    'Bring a light. Many rooms are dark.',
    'Some places stop all magic.'
  ]
};
})();
