/* Naked Doom, Deluxe edition (Ken St. Andre, Flying Buffalo 2017), revised and expanded: paragraphs 1 to 105.
   Game mechanics only: no text from the book is reproduced here; read each paragraph in your copy.
   Step types are run by guided.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = id => ({t:'goto', to:String(id)});
const note = x => ({t:'note', x});
const end = kind => ({t:'end', kind});
const dead = [end('dead')];
const br = x => Array.isArray(x) ? x : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o: o.map(x => [x[0], br(x[1]), x[2], x[3]])});
const iff = (test, pass, fail) => ({t:'if', test, pass: br(pass), fail: br(fail)});
const sr = (lvl, attr, pass, fail) => ({t:'sr', lvl, attr, pass: br(pass), fail: br(fail)});
const srx = (lvl, attr, o) => Object.assign({t:'srx', lvl, attr}, o);
const hits = (n, armor) => ({t:'hits', n, armor: !!armor});
const ap = n => ({t:'ap', n});
const stat = (a, op, v, o) => Object.assign({t:'stat', a, op, v, perm:true}, o||{});
const item = (name, value, o) => Object.assign({t:'item', name, value}, o||{});
const wpn = (w, note) => ({t:'wpn', w, note});
const flag = (k, v) => ({t:'setFlag', k, v});
const init = (k, v) => ({t:'initFlag', k, v});
const fight = o => Object.assign({t:'fight'}, o);
const starve = why => ({t:'statRoll', a:'ST', d:'1d6', sub:true, why});
const wmf = {t:'wmfight'};
const mp = (k, printed, fixed) => ({t:'if', test:`rul:${k}:b`, pass:[note(`You follow the printed text to ${printed}.`), to(printed)], fail:[note(`The printed ${printed} looks like a misprint; you go to ${fixed} (see the rulings to change this).`), to(fixed)]});
const goblin = (dice) => fight({name:'Big goblin', conFlag:'gob', dice, adds:14, ar:4, onDeath:'12', win:[to(34)]});

const S = {
 'start': {s:[
   note('No magic-users. You go in naked: no weapon, armor, money or gear. Bare hands fight with 1 die.'),
   {t:'strip'}, {t:'spd'}, to(1)]},
 '1': {s:[sr(1,'SPD', [sr(1,'LK', 49, [hits(10,true), to(2)])], [hits(10,true), sr(1,'LK', 2, [hits(10,true), to(2)])])]},
 '2': {s:[flag('arrows', true), note('The arrows were poisoned: every saving roll from now on costs you 1 CON.'), to(49)]},
 '3': {s:[fight({name:'Rock troll', mr:30, ap:0, win:[to(37)]})]},
 '4': {s:[ch('A voice in the great cavern.', ['Wait and meet her', [iff('flag:shyanGone', [note('You do not meet her again; something else finds you.'), wmf, to('4b')], [to(21)])]], ['Run down the path between the boulders', 33], ['Hide and watch', [iff('flag:shyanGone', [note('You do not meet her again; something else finds you.'), wmf, to('4b')], [to(45)])]])]},
 '4b': {s:[ch('The great cavern.', ['Run down the path between the boulders', 33])]},
 '5': {s:dead},
 '6': {s:[sr(1,'IQ', 43, 28)]},
 '7': {s:[iff('rul:kcon:b', [{t:'guardFight', name:'Guards', nFlag:'guards', waves:true, leader:{con:15, dice:4, adds:12, ar:10}, other:{con:15, dice:3, adds:10, ar:10}, win:[mp('m7_68', 68, 8)]}], [{t:'guardFight', name:'Guards', nFlag:'guards', waves:true, leader:{con:15, dice:4, adds:12, ar:10}, other:{con:12, dice:3, adds:10, ar:10}, win:[mp('m7_68', 68, 8)]}])]},
 '8': {s:[{t:'treasure', n:3}, ap(5000), note('You may spend adventure points to raise attributes now.'), to(67)]},
 '9': {s:[sr(3,'LK', 4, [wmf, to(4)])]},
 '10': {s:[stat('CHR','sub',1), ch('"Get away from me!"', ['Run away', 33], ['Fight the goblin', 70])]},
 '11': {s:[hits('3d6+14'), iff('CON>=5', [wpn({n:'Goblin spear', d:3, a:0}), flag('gobNoSpear', true), to(52)], [to(35)])]},
 '12': {s:[iff('naked', [], [ch('They leave your body alone, but they take a metal weapon. Is yours made of metal?', ['Yes: they take it', [{t:'loseGear', weapon:true}]], ['No (stone, bamboo or bone)', []])]), iff('kin:Human', [note('Humans do not survive this.'), ...dead], [sr(1,'LK', [stat('CON','set',3,{perm:false}), flag('shyanGone', true), to(4)], dead)])]},
 '13': {s:[sr(1,'IQ', 74, 3)]},
 '14': {s:[ch('Three black pools.', ['Drink from the first (one skull)', 25], ['Drink from the second (two skulls)', 86], ['Drink from the third (three skulls)', 51], ['Drink from none', 61])]},
 '15': {s:[{t:'srAll', none:[to(73)], some:[to(26)], add:'made'}]},
 '16': {s:[{t:'srLog0'}, iff('flag:bamboo', [stat('DEX','add',5,{perm:false})], []),
   sr(1,'DEX', [iff('flag:bamboo',[stat('DEX','sub',5,{perm:false,quiet:true})],[]), sr(1,'LK', 30, 64)], [iff('flag:bamboo',[stat('DEX','sub',5,{perm:false,quiet:true})],[]), sr(1,'LK', 64, 64)])]},
 '17': {s:[ap(124), {t:'gems', n:10}, item('Balrukh whip (13 dice)', 0, {weapon:{n:'Balrukh whip', d:13, a:0, magic:true}}), ch('Another door leads out.', ['Try it', 65], ['Retrace your steps to the lava trench', 78])]},
 '18': {s:[{t:'treasure', magic:true}, to(31)]},
 '19': {s:[to(79)]},
 '20': {s:[item('Bronze goblin dagger (2 dice)', 0, {weapon:{n:'Goblin dagger', d:2, a:0}}), to(96)]},
 '21': {s:[init('gob', 28), ch('A big goblin and a strange woman.', ['Stay and answer politely', 57], ['Attack the goblin', 69], ['Run away', 33])]},
 '22': {s:[init('gob', 28), ch('"Kill it!"', ['Turn and run', 46], ['Fight the goblin', 70], ['Dodge and wrestle his spear away', 71])]},
 '23': {s:[wpn({n:'Goblin spear', d:3, a:0}), flag('gobNoSpear', true), ch('He backs away from you.', ['Let him go', 52], ['Press your advantage', 47])]},
 '24': {s:[to(83)]},
 '25': {s:[{t:'roll', d:'1d6', q:'Drink from the first pool: roll a die', tbl:{1:[hits(20,false)],2:[hits(20,false)],3:[hits(20,false)],4:[hits(20,false)],5:[hits(20,false)],6:[flag('darkSight', true), note('Sweet water: you can now see even in total darkness.')]}}, to(14)]},
 '26': {s:[ch('"Not entirely hopeless."', ['Try for this sword again', 75], ['Try for the Hero Sword', 63], ['Give up and head back', 49])]},
 '27': {s:[ch('A tunnel marked OUT.', ['Follow it', 89], ['Stay after all', 100])]},
 '28': {s:[iff('flag:immune', 90, 77)]},
 '29': {s:[ch('The frog ring glows.', ['You have Deathtrap Equalizer: go there', [note('Roll three dice and go to that A paragraph in Deathtrap Equalizer.'), end('away')]], ["You don't have it: keep the ring", [item('Frog ring', 10), to(89)]])]},
 '30': {s:[{t:'apSR', mult:100}, to(78)]},
 '31': {s:[ch('A royal Khazan tunic, just your size.', ['Put it on', [item('Royal Khazan tunic', 0), note('You are not quite naked any more.')]], ['Leave it', []]), note('There is also one weapon in the room.'), to(91)]},
 '32': {s:[ch('Your new comrades demand a share of your treasure.', ['Share it', [{t:'share', flag:'guards', you:'rul:share:a'}, ap(1000), to(67)]], ['Refuse', [to(44)]])]},
 '33': {s:[{t:'wm', on:1}, to(52)]},
 '34': {s:[ch('You may loot the goblin\'s body.', ['Take the stone-tipped spear (3 dice)', [wpn({n:'Goblin spear', d:3, a:0})]], ['Leave the spear', []]), ch('An old bronze dagger (2 dice).', ['Take it', [item('Bronze goblin dagger (2 dice)', 0, {weapon:{n:'Goblin dagger', d:2, a:0}})]], ['Leave it', []]), ch('A loincloth, and crude bone and shell armor (takes 4 hits).', ['Put them on', [item('Loincloth', 0), {t:'setArmor', n:'Bone and shell armor', h:4}]], ['Leave them', []]),
   ch('"Don\'t hurt me. I can help you."', ['Try again to befriend her', 48], ['Tell her she is your captive', 83])]},
 '35': {s:[to(52)]},
 '36': {s:[ch('His spear clatters down in front of you.', ['Pick it up', 23], ['Run on', 52])]},
 '37': {s:[ap(30), ch('A secret door.', ['Go through', 4], ['Go back', 49])]},
 '38': {s:[ch('"Not really a hero."', ['Try for this sword again', 75], ['Go back', 49])]},
 '39': {s:[iff('flag:immune', [hits(7,false), to(30)], [note('The bat venom makes you fall.'), ...dead])]},
 '40': {s:[sr(1,'ST', 76, 5)]},
 '41': {s:[ch('A bronze frog ring on the altar.', ['Put it on', 29], ['Leave it', 89])]},
 '42': {s:[ch('A room of silvery mist.', ['Walk straight in', [mp('m42_29', 29, 28)]], ['Study it from the doorway', 6])]},
 '43': {s:[iff('flag:immune', [note('The mist does not hurt you.')], [hits('1d6', false)]), to(18)]},
 '44': {s:[{t:'guardFight', name:'The Khazan Killers', nFlag:'guards', leader:{con:15, dice:3, adds:10, ar:7}, other:{con:12, dice:3, adds:10, ar:7}, win:[mp('m44_68', 68, 8)]}]},
 '45': {s:[sr(2,'LK', 81, 93)]},
 '46': {s:[sr(1,'LK', 36, [mp('m46_48', 48, 11)])]},
 '47': {s:[ch('The goblin runs back to the woman.', ['Follow him', 58], ['Let him escape', 52])]},
 '48': {s:[ch('Shyan asks you to be a goblin friend.', ['Agree', [flag('friend', true), to(59)]], ['Refuse', 71])]},
 '49': {s:[ch('Three tunnels.', ['Left', 13], ['Middle', 14], ['Right', 62])]},
 '50': {s:[fight({name:'Goblins', con:7, dice:2, adds:0, n:6, tr:6, win:[to(60)]})]},
 '51': {s:[sr(1,'CON', [stat('ST','mul',3), stat('DEX','mul',3), stat('CHR','mul',3), note('You pass out.'), to(4)], dead)]},
 '52': {s:[iff('naked', [sr(1,'IQ', 98, '52b')], '52b')]},
 '52b': {s:[ch('A warm spring. You could survive here.', ['Stay here', 100], ['Escape these caverns', 27])]},
 '53': {s:[ch('Sniggering behind you.', ['Go back and look', 88], ['Ignore it and go on', 96])]},
 '54': {s:[{t:'arena', on:true}, wmf, {t:'arena', on:false}, to(84)]},
 '55': {s:[{t:'roll', d:'2d6', q:'How many guards come to help him? Roll two dice', set:'guards'}, to(7)]},
 '56': {s:[note('Days of bliss... or so it seems.'), starve('days asleep without food'), to(92)]},
 '57': {s:[srx(1,'CHR', {pass:[to(48)], fail:[to(10)], fumble:[to(22)]})]},
 '58': {s:[ch('"Don\'t kill my servant!"', ['Stop fighting', 95], ['Keep fighting', 24])]},
 '59': {s:[ch('Shyan knows a way out.', ['Trust her and follow', 94], ['Find your own way', 52])]},
 '60': {s:[starve('days of nightmare sleep'), to(27)]},
 '61': {s:[to(4)]},
 '62': {s:[ch('Two swords in the stone.', ['Pull the Hopeless Sword', 15], ['Pull the Hero Sword', 63], ['Walk back to the three tunnels', 49])]},
 '63': {s:[{t:'srAll', all:[to(85)], some:[to(38)], add:'missed'}]},
 '64': {s:dead},
 '65': {s:[sr(1,'LK', 42, [{t:'wmfight', friendly:{r:[6], test:'flag:friend', say:'You are a goblin friend: you say hello and keep going.'}}, to(42)])]},
 '66': {s:[{t:'roll', d:'2d6', q:'How many guards are there? Roll two dice', set:'guards'}, ch('They offer you a place in the Khazan Killers.', ['Join them', 32], ['Attack them', 44])]},
 '67': {s:[end('out')]},
 '68': {s:[starve('days without food'), ch('You wake among the mushrooms.', ['Eat more mushrooms', 97], ['Go back to the pool', 99])]},
 '69': {s:[init('gob', 28), fight({name:'Big goblin', conFlag:'gob', dice:3, adds:14, ar:4, onDeath:'12', win:[to(34)],
   after2:{lose:[ch('You are losing.', ['Make a break for it', [mp('m69_40', 40, 46)]], ['Fight on', [goblin(3)]])], win:[to(58)]}})]},
 '70': {s:[init('gob', 28), iff('flag:gobNoSpear', [goblin(2)], [goblin(3)])]},
 '71': {s:[srx(2,'SPD', {pass:[srx(2,'DEX', {pass:[wpn({n:'Goblin spear', d:3, a:0}), flag('gobNoSpear', true), note('You wrench the spear away from him.'), to(70)], fail:[to(70)]})], fail:[to(70)], fumble:[hits('3d6+14'), iff('CON>=1', 70, 35)]})]},
 '72': {s:[to(84)]},
 '73': {s:[wpn({n:'Hopeless Sword', d:0, a:200, magic:true}, 'A living sword: a straight 200 hits each combat turn. Only you can use it.'), to(4)]},
 '74': {s:[ch('The smell of rock troll.', ['Go on', 3], ['Run back and try another tunnel', 49])]},
 '75': {s:dead},
 '76': {s:[ap(100), to(42)]},
 '77': {s:[hits('5d6', false), to(31)]},
 '78': {s:[ch('A lava trench.', ['Jump it', 40], ['Explore the side tunnel', 53])]},
 '79': {s:[ch('The houris beg you to stay.', ['Accept', 56], ['Ask them to help you escape', 80])]},
 '80': {s:[to(68)]},
 '81': {s:[init('gob', 28), ch('They have not seen you.', ['Let them pass', 52], ['Attack the goblin', 69], ['Step out and talk', 57])]},
 '82': {s:[to(57)]},
 '83': {s:[iff('wounded', [stat('CON','add',1,{perm:false}), stat('ST','sub',1)], []), note('Her spell puts you to sleep. She takes your weapons but leaves the goblin armor.'), {t:'loseGear', weapon:true}, {t:'setArmor', n:'Bone and shell armor', h:4}, to(52)]},
 '84': {s:[ch('A guard calls on you to come out with your hands up.', ['Do as he says', 66], ['Attack him when you get close', 55], ['Try to go back', [mp('m84_92', 92, 72)]])]},
 '85': {s:[wpn({n:'Hero Sword', d:0, a:100, magic:true}, 'A living sword: 100 hits each combat turn. Only you can use it.'), to(4)]},
 '86': {s:[flag('immune', true), note('You are now immune to all poisons. The drink knocks you out.'), to(4)]},
 '87': {s:[to(27)]},
 '88': {s:[ch('Six goblins with daggers.', ['Run away', 96], ['Fight them', [fight({name:'Goblins', con:11, dice:2, adds:5, n:6, ap:300, win:[to(20)]})]])]},
 '89': {s:[ch('A stone bridge over a chasm.', ['Walk across', 16], ['Crawl across', 39], ['Go back to the cavern', 100], ['Explore the edge', 41])]},
 '90': {s:[to(31)]},
 '91': {s:[{t:'wpnRoll', tbl:[['Broadsword',3,4],['Billhook',4],["Woodman's axe",3],['Kukri',2,5],['Common spear',3,1],['Light crossbow (20 bolts)',4]]},
   ch('A weapon waits here.', ['Take it', [{t:'takeW'}, to(54)]], ['Leave it', 84])]},
 '92': {s:[to(9)]},
 '93': {s:[init('gob', 28), ch('The goblin has found you.', ['Leap up and fight', 70], ['Surrender', 82], ['Run for your life', 46])]},
 '94': {s:[{t:'heal'}, {t:'allAttr', op:'add', v:1}, ch('The goblin village.', ['Stay with Shyan as her bodyguard', [end('stay')]], ['Leave when you are ready', 65])]},
 '95': {s:[to(59)]},
 '96': {s:[iff('flag:friend', 101, [fight({name:'The Balrukh', mr:124, ap:0, win:[to(17)]})])]},
 '97': {s:[to(19)]},
 '98': {s:[flag('bamboo', true), wpn({n:'Bamboo spear', d:2, a:0}), to('52b')]},
 '99': {s:[sr(1,'LK', 4, [wmf, to(4)])]},
 '100': {s:[ch('A field of mushrooms.', ['Eat some', 97], ['Carry some back to the grotto', 50], ['Avoid them and explore', 99])]},
 '101': {s:[note('Shyan saves you from the Balrukh.'), to(94)]}
};

const WM = {
 2:{name:'Cave dragon', con:208, dice:21, adds:104, ap:600},
 3:{name:'Lesser Balrukh', mr:84, ap:84, wpn:{n:'Trident', d:9, req:'It needs ST 20 and DEX 16 to use well.'}},
 4:{name:'Troll', mr:78, ap:78},
 5:{name:'Giant cockroach', mr:25, special:'roach', ap:100},
 6:{name:'Goblins', con:8, dice:3, adds:0, count:'1d6', ap:30, tr:6, wpn:{n:'Goblin spear', d:3}},
 7:{name:'Naked madman with a bamboo spear', con:16, dice:3, adds:1, ap:40, wpn:{n:'Bamboo spear', d:3}},
 8:{name:'Evil dwarf', con:20, dice:3, adds:17, ap:80, tr:6, wpn:{n:'Pickax', d:3}},
 9:{name:'Ogre', mr:60, ap:60, tr:6, wpn:{n:'Stalagmite club', d:5, req:'It needs ST 20 to use well.'}},
 10:{name:'Ghouls', mr:52, count:'1d6', ap:50},
 11:{name:'Chimera', mr:27, special:'chimera', ap:108},
 12:{name:'Obsidian spider', mr:244, ar:10, regen:'1d6', ap:488}
};

const PG = {1:10,2:10,3:10,4:10,5:10,6:10,7:10,8:11,9:11,10:11,11:11,12:11,13:11,14:12,15:12,16:13,17:13,18:13,19:13,20:13,21:14,22:14,23:14,24:14,25:14,26:14,27:14,28:14,29:15,30:15,31:15,32:15,33:15,34:15,35:16,36:16,37:16,38:16,39:16,40:16,41:17,42:17,43:17,44:17,45:17,46:17,47:17,48:18,49:18,50:18,51:18,52:18,53:19,54:19,55:19,56:19,57:19,58:19,59:19,60:19,61:20,62:20,63:20,64:20,65:20,66:20,67:21,68:21,69:21,70:21,71:21,72:21,73:22,74:22,75:22,76:22,77:22,78:22,79:23,80:23,81:23,82:23,83:23,84:23,85:24,86:24,87:24,88:24,89:24,90:25,91:25,92:25,93:25,94:25,95:25,96:26,97:26,98:27,99:27,100:27,101:27,102:28,103:30,104:31,105:32};

window.BOOKS.ndd = {
  id:'tt:4', deluxe:true, title:'Naked Doom', sys:'tt', S, WM, start:'start', treasure:'nd',
  rulings:[{k:'kcon', q:'The other guards in section 7', a:'CON 12 each, like the Khazan Killers in 44', b:'CON 15 each, like their leader', why:'Section 7 gives their dice, adds and armor but not their CON.'},
    {k:'share', q:'Sharing your loot with the Killers', a:'Split among everyone in the room: the guards, their leader and you', b:'Split by the guards and their leader only, and you keep one share of that', why:'The book says to divide by "the number of men in the room" without saying whether you count.'},
    {k:'m84_92', q:'Section 84: the book prints "go to 92" for going back', a:'Go to 72 instead: you cannot get back into the room, as the original has it', b:'Follow the printed 92', why:'92 is where you wake among the mushrooms after days of bliss, which does not fit turning back.'},
    {k:'m7_68', q:'Section 7: the book prints "go to 68"', a:'Go to 8 instead: the guard room, as the original does.', b:'Follow the printed 68', why:'The printed number does not fit what is happening.'},
    {k:'m42_29', q:'Section 42: the book prints "go to 29"', a:'Go to 28 instead: as walking into the mist does in the original.', b:'Follow the printed 29', why:'The printed number does not fit what is happening.'},
    {k:'m44_68', q:'Section 44: the book prints "go to 68"', a:'Go to 8 instead: the guard room, as the original does.', b:'Follow the printed 68', why:'The printed number does not fit what is happening.'},
    {k:'m46_48', q:'Section 46: the book prints "go to 48"', a:'Go to 11 instead: where his thrown spear hits you, which fits a failed escape.', b:'Follow the printed 48', why:'The printed number does not fit what is happening.'},
    {k:'m69_40', q:'Section 69: the book prints "go to 40"', a:'Go to 46 instead: the escape.', b:'Follow the printed 40', why:'The printed number does not fit what is happening.'}],
  sectionLabel: id => id==='start' ? 'Prologue' : String(id).replace(/b$/,''),
  sectionNote: id => id==='52b' ? 'read on from the middle of 52' : '',
  pdfPage: id => id==='start' ? 8 : id==='wm' ? 28 : (PG[parseInt(id,10)] || 8),
  pdfPages:[36],
  pdfHint:'This guide follows the Deluxe edition (2017), revised and expanded, 36 pages.',
  rules:{ defaultSR:{lvl:1, attr:'LK'}, plus10:false, oneVisit:false,
    setup:{ steps:['roll','name','go'], types:true, readyNote:'You go in naked: whatever you carry now is taken away at the door.' } },
  placeName: id => ({'49':'Three tunnels','14':'Bone grotto','62':'Sword room','4':'Great cavern','52':'Warm spring','100':'Mushroom field','89':'The chasm','96':"Balrukh's chamber",'78':'Lava trench','84':'The way out'})[id] || '',
  startLine:'You are thrown naked through the iron gate.', enterLabel:'Run, dog!',
  tips:[
    'Warriors and rogues who know no magic only; first or second level is best.',
    'Everything you carry is taken at the door, so the app strips your hero when you start.',
    'Deluxe adds Shyan and her goblins, and a goblin friend may be spared the Balrukh.',
    'In three places the Deluxe text points to the wrong paragraph; the app follows the sensible one and tells you.'
  ]
};
})();
