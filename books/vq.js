/* Vvvarrr's Qiip, Deadly Combat Deluxe T&T version (Ken St. Andre, Trollhalla Press 2011, revised 2020), paragraphs <0> to <59>.
   Game mechanics only: no text from the book is reproduced here; read each paragraph in your copy.
   Fights use the book's Deadly Combat rules (saving rolls on Combat Essence). Your charms are rolled the first time you open your pack at <13>.
   Where a paragraph number looks misprinted, the guide says what the book prints. Step types are run by guided.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PGV = {"start":14,"0":14,"1":14,"2":15,"3":16,"4":16,"5":17,"6":18,"7":18,"8":20,"9":20,"10":21,"11":22,"12":23,"13":23,"14":27,"15":28,"16":28,"17":29,"18":30,"19":30,"20":30,"21":31,"22":31,"23":32,"24":32,"25":33,"26":34,"27":34,"28":36,"29":37,"30":38,"31":38,"32":39,"33":39,"34":40,"35":42,"36":42,"37":42,"38":44,"39":45,"40":46,"41":47,"42":48,"43":48,"44":49,"45":50,"46":52,"47":52,"48":53,"49":53,"50":54,"51":54,"52":55,"53":56,"54":56,"55":56,"56":57,"57":57,"58":57,"59":57};
const to = id => ({t:'goto', to:String(id)});
const note = x => ({t:'note', x});
const end = kind => ({t:'end', kind});
const A = x => Array.isArray(x) ? x.map(y => (typeof y==='string' || typeof y==='number') ? to(y) : y) : (x && typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o: o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const iff = (test, pass, fail) => ({t:'if', test, pass: A(pass), fail: fail==null ? [] : A(fail)});
const sr = (lvl, attr, pass, fail) => ({t:'sr', lvl, attr, pass: A(pass), fail: A(fail)});
const flag = (k, v) => ({t:'setFlag', k, v: v===undefined ? true : v});
const ap = n => ({t:'ap', n});
const fight = o => { const f = Object.assign({t:'fight', noFlee:true}, o); if(f.win) f.win = A(f.win); return f; };
const d6sr = (attr, pass, fail) => ({t:'vqD6SR', attr, pass: A(pass), fail: A(fail)});
const pack = ['Open your pack and use a charm (13)', [{t:'aoMark', k:'from13', here:true}, to(13)]];
const dead = [end('dead')];
const pit = then => [d6sr('Acrobatics/Agility~DEX', [d6sr('Acrobatics/Agility~SPD', then, [note('A sheet of flame: you fall into the pit.'), ...dead])], [note('You slip off the ledge into the fire.'), ...dead])];

const S = {
 'start': {s:[note('For humans, elves, dwarves, hobbs and a few monster types like uruks; not for wizards (a rogue may know Take That You Fiend). Level 4 or higher is advised. Fights use Deadly Combat: your Combat Essence is the average of your 8 attributes, and each round both sides make saving rolls on Essence to hit for full damage. When a foe hits, the guide makes your stunting roll on your best attribute to dodge it. Humans get two tries at any saving roll.'), flag('deadly'), to(0)]},
 '0': {s:[ch('Night is coming, an hour of daylight left.', ['Camp on the mountainside and climb in the morning', 1], ['Walk into the village of Vvvarrr\'s Qiip', 10], ['A sudden attack of common sense: turn back', 20])]},
 '1': {s:[note('Look for a sheltered place to camp: a L2 roll on a wilderness-survival talent, or L3 on Luck.'), ch('Which roll?', ['A wilderness-survival talent (L2)', [sr(2,'Wilderness Survival/Survival/Tracking~LK', 11, 12)], 'tal:Wilderness Survival/Survival/Tracking'], ['Luck (L3)', [sr(3,'LK', 11, 12)]])]},
 '2': {s:[note('You sleep through the night: 1 CON back if you were hurt (all of it, if you are a troll).'), iff('kin:troll', {t:'heal'}, {t:'aoHeal', n:1}), ch('Morning.', pack, ['Pick up your gear and climb', 14])]},
 '3': {s:[note('Something hungry has found you.'), {t:'vqWM', win:[to(11)]}]},
 '4': {s:[ch('Flying away.', ['Back to the starting point (1)', 1], ['A safe place to rest', 11], ['Leave the adventure: fly back to the hermit\'s house and home to Khazan', [ap(100), end('out')]])]},
 '5': {s:[note('You wake among the yetis; your pack has been rummaged through.'), {t:'vqCharms'}, iff('flag:ch_torque>0', 16, 17)]},
 '6': {s:[to(8)]},
 '7': {s:[ch('A griffin dives at you out of the clouds.', ['Fight it in the air', 27], ['Dodge, flee and get back on the ground', 18])]},
 '8': {s:[sr(3,'LK', 19, [note('Only a ledge where something big stops to eat.'), flag('from8'), to(14)])]},
 '9': {s:[note('Through the illusory wall: a long tunnel, and the fire pit.'), ch('The narrow ledge past the fire pit.', pack, ['Try the ledge', 33], ['Go back outside and wait for the dragon', 24])]},
 '10': {s:[ch('Seven huge yetis surround you, waving stone weapons.', ['Go for your weapons', 15], ['Sit down and wait for them to calm down', 25])]},
 '11': {s:[note('A sheltered ledge. Your sunstone keeps you warm.'), {t:'wizMax'}, sr(2,'LK', 2, 3)]},
 '12': {s:[note('You fall and knock yourself out: 3 CON, and a concussion costs 3 IQ for the rest of the adventure.'), {t:'hits', n:3, armor:false}, {t:'stat', a:'IQ', op:'sub', v:3, perm:false, trip:true}, to(5)]},
 '13': {s:[{t:'vqCharms'}, to('13m')]},
 '13m': {s:[ch('Your charms.',
     ['Drink the Deluxe Healing Potion', [{t:'vqPotion'}, to('13m')], 'flag:ch_potion>0'],
     ['Reach into the Pouch of Gems: "gimmeejool"', [{t:'vqGem'}, to('13m')], 'flag:ch_pouch>0'],
     ['Use the Ring of Flight', [{t:'vqUse', k:'ring', name:'Ring of Flight'}, to(21)], 'flag:ch_ring>0'],
     ['Done: back to where you were', [{t:'aoBack', k:'from13', def:'14'}]])], pass:true},
 '14': {s:[{t:'aoAddN', k:'dots14'}, note('Put a dot by <14>: the dots are the level of both saving rolls.'), {t:'vqClimb'}]},
 '15': {s:[note('Seven yetis, monster rating 150 each (16 dice + 75, Essence 75), and they can all reach you.'), sr(7,'LK', 5, 26)]},
 '16': {s:[{t:'vqUse', k:'torque', name:'Torque of Wizard Speech'}, note('The yetis worship Vvvarrr. Knurrgh will gather the males to decide what to do with you.'), to(28)]},
 '17': {s:[sr(1,'CHR', 30, 29)]},
 '18': {s:[sr(3,'SPD', [note('The book sends you to <33> here.'), to(33)], [note('The book sends you to <34> here.'), to(34)])]},
 '19': {s:[ch('The entrance to Vvvarrr\'s cave is disguised.', ['Enter the cave', 9], ['Wait outside on the ledge', 24])]},
 '20': {s:[note('You head back. On the second day, a wandering monster.'), {t:'vqWM', win:[note('You escape the Khargish Mountains to adventure another day.'), end('out')]}]},
 '21': {s:[ch('Why are you flying?', ['To escape', 4], ['To find the dragon\'s cave (L3 on Luck)', [sr(3,'LK', 6, 7)]])]},
 '22': {s:[note('A spot to rest.'), ch('Rest a moment.', pack, ['Carry on', '22b'])]},
 '22b': {s:[iff('flag:from8', [flag('from8', false), note('You rest a bit and keep climbing.'), to(14)], [{t:'vqDots'}])], pass:true},
 '23': {s:[{t:'vqFall'}, ch('After the fall.', ['Open your pack and use a magic item', [iff('rul:m23:b', [note('You follow the printed <6>.'), to(6)], [{t:'aoMark', k:'from13', here:true}, to(13)])]], ['Make camp and rest', 11], ['Climb again', 14])]},
 '24': {s:[note('Waiting on the windy ledge.'), ch('Wait.', pack, ['Wait for the dragon (L7 on Luck)', [{t:'aoAddN', k:'dots24'}, sr(7,'LK', 34, 35)]])]},
 '25': {s:[ch('You sit, the picture of peace.', pack, ['Put on the Torque and talk to them', 16, 'flag:ch_torque>0'], ['Use pictures and signs', 17])]},
 '26': {s:[note('You die hideously.'), ...dead]},
 '27': {s:[note('The griffin: monster rating 400 (41 dice + 200, Essence 200), armor that takes 10 hits. Each round a Speed roll, one level higher each time you make it: made, you strike unopposed; missed, you both may hit.'), fight({name:'Griffin', mr:400, ar:10, ao:{griffin:true}, ap:400, win:[note('Your flying charge is running out; you land on a ledge scattered with bones.'), to(6)]})]},
 '28': {s:[note('Seven male yetis listen. Seven saving rolls on Charisma (or a Persuasion or Bargaining talent), levels 1 to 7: each made is a vote for you.'), {t:'vqVotes', attr:'Persuasion/Bargaining~CHR'}]},
 '29': {s:[ch('Leave or die: two males escort you a day away.', ['Count yourself lucky', 20], ['Sneak back and climb on your own', 1])]},
 '30': {s:[note('They show you a path up the mountain.'), to(14)]},
 '31': {s:[{t:'setRoll', d:'1d6', k:'sleeps', label:'How many times you sleep'}, ch('A woman in ancient armor sorts through the hoard.', ['Shout to stop her', 45], ['Join her', 44], ['Stay hidden', 43])]},
 '32': {s:[{t:'item', name:'Tiara with 20 diamonds', value:0, k:'tiara', note:'From Vvvarrr\'s hoard.'}, d6sr('LK', 42, 52)]},
 '33': {s:[note('The ledge past the fire pit: a die for the level of a Dexterity roll (or Acrobatics or Agility), then a die for a Speed roll.'), ...pit([ch('Past the pit: flip a coin to see if Vvvarrr is home.', ['Flip the coin', [{t:'roll', d:'1d6', q:'Flip a coin (a die: 1 to 3 heads)', tbl:{1:A(50), 2:A(50), 3:A(50), 4:A(49), 5:A(49), 6:A(49)}}]])])]},
 '34': {s:[note('Vvvarrr lands on the ledge: ten years as her servant, and then immortality.'), to(59)]},
 '35': {s:[note('A blizzard: you must go into the cave to live.'), to(9)]},
 '36': {s:[ch('Invisible, you grab your pack and run.', ['Climb on your own', 1], ['Give up', 20])]},
 '37': {s:[note('Vvvarrr comes to the village: you become her apprentice, "Dragonservant".'), ap(1000), to(59)]},
 '38': {s:[ch('Vvvarrr will hear you if you climb to her cave.', ['Climb', 1], ['Cancel the quest', 20])]},
 '39': {s:[ch('"Tell me why you should not be my meal."', ['A Persuasion, Bargaining or public-speaking talent: L4 plus your Charisma', [sr(4,'Persuasion/Bargaining/Public Speaking~CHR', 53, 54)], 'tal:Persuasion/Bargaining/Public Speaking'], ['You have no such talent', 54])]},
 '40': {s:[note('"Cowards always have a rotten flavor." Back past the fire pit.'), ...pit([note('The book sends you to <55> here, where you challenge the dragon; you are out of her cavern.'), ch('Out of the cavern.', ['Leave the mountain (as the story clearly means)', 20], ['Follow the printed <55>', 55])])]},
 '41': {s:[note('Rav was Vvvarrr: "Dragonservant".'), ap(1000), to(59)]},
 '42': {s:[note('Out with the tiara, but the fire pit again.'), ...pit([note('The book sends you to <55> here, where you challenge the dragon; you are out of her cavern with your treasure.'), ch('Out of the cavern.', ['Leave the mountain with the tiara', 20], ['Follow the printed <55>', 55])])]},
 '43': {s:[ch('Vvvarrr returns: "Come out, thief!"', ['Go out and protest your innocence', 39], ['Sneak away', 40])]},
 '44': {s:[ch('Rav digs for the Chalice of Eternity.', ['Help her dig', 51], ['Tell her to stop', 41])]},
 '45': {s:[note('The woman becomes the dragon: "Dragonservant".'), ap(1000), to(59)]},
 '46': {s:[ch('The yetis attack.', ['Put on the Cap of Phantoms', [{t:'vqUse', k:'cap', name:'Cap of Phantoms'}, to(36)], 'flag:ch_cap>0'], ['You have no cap', 26])]},
 '47': {s:[note('They will not hinder you; they show you a trail.'), to(14)]},
 '48': {s:[note('Zorrr\'ha takes a message to Vvvarrr.'), d6sr('LK', 37, 38)]},
 '49': {s:[ch('The hoard, and no dragon.', ['Wait', 31], ['Plunder the hoard', 32])]},
 '50': {s:[ch('The dragon admires a suit of plate on her hoard.', ['Step up boldly and salute her', 56], ['Back out now', 40])]},
 '51': {s:[note('"You should know better than to steal from a dragon." CRUNCH!'), ...dead]},
 '52': {s:[ch('"Stop, thief!"', ['Talk your way out', 53], ['Run for it', 54], ['Fight your way out', 55])]},
 '53': {s:[note('You toss the tiara back with an audacious lie.'), {t:'delItem', k:'tiara'}, d6sr('CHR', 56, 57)]},
 '54': {s:[note('SIZZLE!'), ...dead]},
 '55': {s:[note('"A mortal champion! Prepare yourself." Use any charms first: flying makes you harder to hit, invisibility doubles your totals.'), ch('Ready?', pack, ['Fight Vvvarrr', 58])]},
 '56': {s:[note('"You may leave my cave and tell the world of the glory and generosity of Vvvarrr."'), to(20)]},
 '57': {s:[note('"I don\'t believe you."'), to(54)]},
 '58': {s:[note('An epic battle from your side; an amusing moment from hers.'), ...dead]},
 '59': {s:[note('Ten years of service: take this hero through 10 other T&T or Monsters! Monsters! adventures (not the same one twice, and not Agent of Death); half of all treasure goes to Vvvarrr. Die in any of them and you fail. Survive all ten and she shares her blood: long life, immune to disease and poison, never seeming to age.'), {t:'elNote', x:'Dragonservant of Vvvarrr: ten adventures to go (not Agent of Death, none twice), half of all treasure to Vvvarrr.'}, end('out')]}
};

window.BOOKS.vq = {
  id:"ttm:Vvvarrr's Qiip", deluxe:true, title:"Vvvarrr's Qiip", sys:'tt', S, start:'start',
  sectionLabel: id => id==='start' ? 'Introduction' : `<${String(id).replace(/[bm]$/,'')}>`,
  pdfPage: id => id==='start' ? 5 : (PGV[id] || PGV[String(id).replace(/[a-z]+$/,'')] || 14), pdfPages:[72],
  rulings:[{k:'m23', q:'After a fall at <23>, "open your pack and use a magic item" says go to <6>, which is flying round the mountain top', a:'Go to <13>, your pack, as every other paragraph does', b:'Follow the printed <6>', why:'<13> is where you open your pack everywhere else; <6> only follows a flight.'}],
  pdfHint:'This guide follows the Deadly Combat Deluxe T&T version of Vvvarrr\'s Qiip (72 pages).',
  test: (c, t) => undefined,
  rules:{ ed:'d', plus10:false, oneVisit:false },
  placeName: id => ({'0':'The foot of the mountain','10':'Vvvarrr\'s Qiip','14':'The climb','9':'The fire pit','49':'The dragon\'s cavern','50':'The dragon\'s cavern'})[id] || '',
  startLine:'The Khargish Mountains, at the foot of Vvvarrr\'s mountain.', enterLabel:'Begin',
  tips:['Open your pack at <13> to see which charms you have left.', 'The climb at <14> gets harder every time you read it.', 'A Persuasion or Bargaining talent helps with the yetis and the dragon.']
};
})();
