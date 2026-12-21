/* Naked Doom (Ken St. Andre, Flying Buffalo 1977), second edition text, sections 1A to 20D.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by guided.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = id => ({t:'goto', to:id});
const note = x => ({t:'note', x});
const end = kind => ({t:'end', kind});
const dead = [end('dead')];
const ch = (q, ...o) => ({t:'choose', q, o: o.map(x => [x[0], Array.isArray(x[1]) ? x[1] : [to(x[1])], x[2], x[3]])});
const iff = (test, pass, fail) => ({t:'if', test, pass: Array.isArray(pass)?pass:[to(pass)], fail: Array.isArray(fail)?fail:[to(fail)]});
const sr = (lvl, attr, pass, fail) => ({t:'sr', lvl, attr, pass: Array.isArray(pass)?pass:[to(pass)], fail: Array.isArray(fail)?fail:[to(fail)]});
const hits = (n, armor) => ({t:'hits', n, armor: !!armor});
const ap = n => ({t:'ap', n});
const stat = (a, op, v, o) => Object.assign({t:'stat', a, op, v, perm:true}, o||{});
const item = (name, value, o) => Object.assign({t:'item', name, value}, o||{});
const wpn = (w, note) => ({t:'wpn', w, note});
const flag = (k, v) => ({t:'setFlag', k, v});
const fight = o => Object.assign({t:'fight'}, o);
const starve = why => ({t:'statRoll', a:'ST', d:'1d6', sub:true, why});
const arrow = [hits(10, true)];
const wmf = {t:'wmfight'};

const S = {
 'start': {s:[
   note('No magic-users. You go in naked: no weapon, armor, money or gear. Bare hands fight with 1 die.'),
   {t:'strip'}, {t:'spd'}, to('1A')]},
 '1A': {s:[sr(1,'SPD', [sr(1,'LK','2A',[...arrow, to('3A')])], [...arrow, sr(1,'LK',[to('3A')],[...arrow, to('3A')])])]},
 '1B': {s:[sr(1,'IQ','4B','5A')]},
 '1C': {s:[{t:'roll', d:'1d6', q:'Drink from the first pool: roll a die', tbl:{1:[hits(20,false)],2:[hits(20,false)],3:[hits(20,false)],4:[hits(20,false)],5:[hits(20,false)],6:[flag('darkSight', true), note('Sweet water: you can now see even in total darkness.')]}}, to('3B')]},
 '1D': {s:[ap(500), ch('A secret door.', ['Go through it', '7A'], ['Go back', '2A'])]},
 '2A': {s:[ch('Three tunnels.', ['Left', '1B'], ['Middle', '3B'], ['Right', '4A'])]},
 '2B': {s:[to('7A')]},
 '2C': {s:[wpn({n:'Hopeless Sword', d:0, a:200, magic:true}, 'A living sword: a straight 200 hits each combat turn. Only you can use it.'), to('7A')]},
 '2D': {s:[wpn({n:'Hero Sword', d:0, a:100, magic:true}, 'A living sword: 100 hits each combat turn. Only you can use it.'), to('7A')]},
 '2E': {s:[to('14E')]},
 '3A': {s:[flag('arrows', true), note('The arrows were poisoned: every saving roll from now on costs you 1 CON.'), to('2A')]},
 '3B': {s:[ch('Three black pools.', ['Drink from the first (one skull)', '1C'], ['Drink from the second (two skulls)', '4C'], ['Drink from the third (three skulls)', '6A'], ['Drink from none', '2B'])]},
 '3C': {s:[ch('"Not entirely hopeless."', ['Try for this sword again', '6C'], ['Try for the Hero Sword', '6B'], ['Give up and head back', '2A'])]},
 '3D': {s:[ch('"Not really a hero."', ['Try for this sword again', '6C'], ['Go back', '2A'])]},
 '3E': {s:[fight({name:'Goblins', con:7, dice:2, adds:-2, n:6, tr:6, win:[to('20C')]})]},
 '4A': {s:[ch('Two swords in the stone.', ['Pull the Hopeless Sword', '5B'], ['Pull the Hero Sword', '6B'], ['Walk back to the three tunnels', '2A'])]},
 '4B': {s:[ch('The smell of rock troll.', ['Go on', '5A'], ['Run back and try another tunnel', '2A'])]},
 '4C': {s:[flag('immune', true), note('You are now immune to all poisons. The drink knocks you out.'), to('7A')]},
 '4D': {s:[flag('bamboo', true), wpn({n:'Bamboo spear', d:2, a:0}), to('8Ab')]},
 '5A': {s:[fight({name:'Rock troll', con:25, dice:2, adds:15, special:'tire', ap:0, win:[to('1D')]})]},
 '5B': {s:[{t:'srAll', none:[to('2C')], some:[to('3C')], add:'made'}]},
 '5C': {s:[ch('A tunnel marked OUT.', ['Follow it', '12A'], ['Stay after all', '9A'])]},
 '5D': {s:[iff('flag:immune', [hits(7,false), to('13A')], [note('The bat venom makes you fall.'), ...dead])]},
 '6A': {s:[sr(1,'CON', [stat('ST','mul',3), stat('DEX','mul',3), stat('CHR','mul',3), note('You pass out.'), to('7A')], dead)]},
 '6B': {s:[{t:'srAll', all:[to('2D')], some:[to('3D')], add:'missed'}]},
 '6C': {s:dead},
 '6D': {s:[to('5C')]},
 '6E': {s:[sr(1,'LK','7A',[wmf, to('7A')])]},
 '7A': {s:[{t:'wm', on:1}, to('8A')]},
 '7B': {s:[{t:'srLog0'}, iff('flag:bamboo', [stat('DEX','add',5,{perm:false})], []),
   sr(1,'DEX', [iff('flag:bamboo',[stat('DEX','sub',5,{perm:false,quiet:true})],[]), sr(1,'LK','13A','8B')], [iff('flag:bamboo',[stat('DEX','sub',5,{perm:false,quiet:true})],[]), sr(1,'LK','8B','8B')])]},
 '7C': {s:[ch('The frog ring glows.', ['You have Deathtrap Equalizer: go there', [note('Roll three dice and go to that A paragraph in Deathtrap Equalizer.'), end('away')]], ["You don't have it: keep the ring", [item('Frog ring', 10), to('12A')]])]},
 '7D': {s:[sr(1,'ST','8C','9B')]},
 '8A': {s:[iff('naked', [sr(1,'IQ','4D','8Ab')], '8Ab')]},
 '8Ab': {s:[ch('A warm spring. You could survive here.', ['Stay here', '9A'], ['Escape these caverns', '5C'])]},
 '8B': {s:dead},
 '8C': {s:[ap(100), to('13B')]},
 '8D': {s:[ch('Six goblins with daggers.', ['Run away', '12B'], ['Fight them', [fight({name:'Goblins', con:9, dice:1, adds:5, n:6, ap:300, win:[to('17D')]})]])]},
 '9A': {s:[ch('A field of mushrooms.', ['Eat some', '2E'], ['Carry some back to the grotto', '3E'], ['Avoid them and explore', '6E'])]},
 '9B': {s:dead},
 '9C': {s:[ap(1200), {t:'gems', n:10}, ch('A door out of the chamber.', ['Try it', '11C'], ['Retrace your steps to the lava trench', '14A'])]},
 '9D': {s:[iff('flag:immune', '14B', '11D')]},
 '11A': {s:[ch('A bronze frog ring on the altar.', ['Put it on', '7C'], ['Leave it', '12A'])]},
 '11B': {s:[ch('Sniggering behind you.', ['Go back and look', '8D'], ['Ignore it and go on', '12B'])]},
 '11C': {s:[to('13B')]},
 '11D': {s:[hits('5d6', false), to('16A')]},
 '12A': {s:[ch('A stone bridge over a chasm.', ['Walk across', '7B'], ['Crawl across', '5D'], ['Go back to the cavern', '9A'], ['Explore the edge', '11A'])]},
 '12B': {s:[fight({name:'Balrog', con:84, dice:8, adds:96, ap:0, win:[to('9C')]})]},
 '12C': {s:[sr(1,'IQ','16B','9D')]},
 '12D': {s:[{t:'treasure', magic:true}, to('16A')]},
 '13A': {s:[{t:'apSR', mult:100}, to('14A')]},
 '13B': {s:[ch('A room of silvery mist.', ['Walk straight in', '9D'], ['Study it from the doorway', '12C'])]},
 '13C': {s:[{t:'arena', on:true}, wmf, {t:'arena', on:false}, to('14C')]},
 '13D': {s:[{t:'roll', d:'2d6', q:'How many guards are there? Roll two dice', set:'guards'}, ch('They offer you a place in the Khazan Killers.', ['Join them', '19A'], ['Attack them', '19B'])]},
 '14A': {s:[ch('A lava trench.', ['Jump it', '7D'], ['Explore the side tunnel', '11B'])]},
 '14B': {s:[to('16A')]},
 '14C': {s:[ch('A guard calls on you to come out with your hands up.', ['Do as he says', '13D'], ['Attack him when you get close', '16C'], ['Try to go back', '17B'])]},
 '14D': {s:[iff('rul:kcon:b', [{t:'guardFight', name:'Guards', waves:true, leader:{con:15, dice:4, adds:12, ar:10}, other:{con:15, dice:3, adds:10, ar:10}, win:[to('17C')]}], [{t:'guardFight', name:'Guards', waves:true, leader:{con:15, dice:4, adds:12, ar:10}, other:{con:12, dice:3, adds:10, ar:10}, win:[to('17C')]}])]},
 '14E': {s:[to('16E')]},
 '16A': {s:[ch('A royal Khazan tunic, just your size.', ['Put it on', [item('Royal Khazan tunic', 0), note('You are not quite naked any more.')]], ['Leave it', []]), note('There is also one weapon in the room.'), to('17A')]},
 '16B': {s:[iff('flag:immune', [note('The mist does not hurt you.')], [hits('1d6', false)]), to('12D')]},
 '16C': {s:[to('14D')]},
 '16D': {s:[end('out')]},
 '16E': {s:[ch('The houris beg you to stay.', ['Accept', '19C'], ['Ask them to help you escape', '20A'])]},
 '17A': {s:[ch('The book has you find this weapon in your own Tunnels & Trolls rulebook.', ['Roll in my rulebook\'s weapons lists', [
     {t:'roll', d:'1d6', set:'wcat', q:'One die for the weapons section: 1 swords, 2 pole weapons, 3 hafted, 4 daggers, 5 spears, 6 bows and other projectile weapons'},
     {t:'roll', d:'daro', set:'wcount', q:'Two dice, doubles add and roll again: count down that list from the top, starting again at the top if you run off the end'},
     {t:'num', q:'Dice of the weapon you landed on', k:'wd', min:1, max:20, def:2, btn:'Set dice', say:'Dice:'},
     {t:'num', q:'Its adds (0 if none)', k:'wa', min:0, max:50, def:0, btn:'Set adds', say:'Adds:'},
     {t:'pendWFlags'}]],
     ['No rulebook to hand: roll on the app\'s short list', [{t:'wpnRoll', tbl:[['Scimitar',4],['Pike',6],['Morningstar mace',5],['Sax',2,5],['Trident',4,3],['Quarterstaff',2]]}, note('This short list is the app\'s own stand-in, not the book\'s.')]]),
   ch('A weapon waits here.', ['Pick it up', [{t:'takeW'}, to('13C')]], ['Leave it and go into the tunnel', '14C'])]},
 '17B': {s:[to('14C')]},
 '17C': {s:[{t:'treasure', n:3}, ap(5000), to('16D')]},
 '17D': {s:[item('Goblin dagger (1 die)', 0, {weapon:{n:'Goblin dagger', d:1, a:0}}), to('12B')]},
 '19A': {s:[ch('Share your loot with the Killers?', ['Share it', [{t:'share', flag:'guards', you:'rul:share:a'}, ap(1000), to('16D')]], ['Refuse', '19B'])]},
 '19B': {s:[{t:'guardFight', name:'The Khazan Killers', nFlag:'guards', leader:{con:15, dice:3, adds:10, ar:7}, other:{con:12, dice:3, adds:10, ar:7}, win:[to('17C')]}]},
 '19C': {s:[note('Days of bliss... or so it seems.'), starve('days asleep without food'), to('20B')]},
 '19D': {s:[starve('days without food'), ch('You wake among the mushrooms.', ['Eat more mushrooms', '2E'], ['Go back to the pool', '6E'])]},
 '20A': {s:[to('19D')]},
 '20B': {s:[to('20D')]},
 '20C': {s:[starve('days of nightmare sleep'), to('5C')]},
 '20D': {s:[sr(3,'LK','7A',[wmf, to('7A')])]}
};

const WM = {
 2:{name:'Cave dragon', con:225, dice:15, adds:104, ap:600},
 3:{name:'Balrog', con:98, dice:8, adds:77, ap:500, wpn:{n:"Balrog's whip", d:8}},
 4:{name:'Troll', con:39, dice:3, adds:12, ap:200},
 5:{name:'Giant cockroach', con:15, dice:2, adds:5, special:'roach', ap:100},
 6:{name:'Evil dwarf', con:20, dice:2, adds:17, ap:80, tr:6, wpn:{n:'Pickax', d:2}},
 7:{name:'Naked madman with a bamboo spear', con:15, dice:2, adds:1, ap:40, wpn:{n:'Bamboo spear', d:2}},
 8:{name:'Goblins', con:7, dice:2, adds:-4, count:'1d6', ap:30, tr:6, wpn:{n:'Goblin spear', d:2}},
 9:{name:'Ogre', con:20, dice:2, adds:3, ap:100, tr:6},
 10:{name:'Ghouls', con:51, dice:3, adds:10, count:'1d6', ap:150},
 11:{name:'Chimera', con:27, dice:4, adds:16, special:'chimera', ap:400},
 12:{name:'Shoggoth', con:850, dice:20, adds:267, ap:5000, tr:6, pre:['shogSR']}
};

const PG = {1:7,2:8,3:9,4:10,5:11,6:13,7:14,8:15,9:16,10:18,11:20,12:21,13:22,14:23,15:24,16:25,17:26,18:27,19:28,20:30};

window.BOOKS.nd = {
  id:'tt:4', title:'Naked Doom', sys:'tt', S, WM, start:'start', treasure:'nd',
  rulings:[{k:'kcon', q:'The other guards in 14D', a:'CON 12 each, like the Khazan Killers in 19B', b:'CON 15 each, like their leader', why:'Section 14D gives their dice, adds and armor but not their CON.'},
    {k:'share', q:'Sharing your loot in 19A', a:'Split among everyone in the room: the guards, their leader and you', b:'Split by the guards and their leader only, and you keep one share of that', why:'The book says to divide by "the number of men in the room" without saying whether you count.'}],
  sectionLabel: id => id==='start' ? 'Prologue' : id.replace(/b$/,''),
  sectionNote: id => id==='8Ab' ? 'read on from the middle of 8A' : '',
  pdfPage: id => id==='start' ? 6 : id==='wm' ? 18 : (PG[parseInt(id,10)] || 6),
  pdfPages:[35],
  pdfHint:'This guide follows the second edition with sections 1A to 20D (35 pages): choose "04 - Naked Doom - revised edition.pdf".',
  rules:{ defaultSR:{lvl:1, attr:'LK'}, plus10:false, oneVisit:false,
    setup:{ steps:['roll','name','go'], types:true, readyNote:'You go in naked: whatever you carry now is taken away at the door.' } },
  placeName: id => ({'2A':'Three tunnels','3B':'Bone grotto','4A':'Sword room','7A':'Great cavern','8A':'Warm spring','9A':'Mushroom field','12A':'The chasm','12B':"Balrog's chamber",'14A':'Lava trench','14C':'The way out'})[id] || '',
  startLine:'You are thrown naked through the iron gate.', enterLabel:'Run, dog!',
  tips:[
    'Warriors and rogues who know no magic only; first or second level is best.',
    'Everything you carry is taken at the door, so the app strips your hero when you start.',
    'This is a very deadly book. Poison immunity and the swords in the stone can save you.'
  ]
};
})();
