/* J. H. Brennan, The Gateway of Doom (GrailQuest 3, 1984). Sections 1 to 201, the prologue at the crossroads, and the
   Dreamtime (d2 to d12). The Ghastly Kingdom of the Dead is walked on the book's four maps: in a corridor you choose a
   door, and the guide counts the squares and makes the Wandering Monster rolls the book asks for. Game mechanics only:
   no text from the book is reproduced here; read each section in your copy. Step types are run by gqg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG={"1":9,"2":11,"3":13,"4":13,"5":14,"6":14,"7":15,"8":15,"9":16,"10":16,"11":17,"12":17,"13":17,"14":18,"15":18,"16":19,"17":19,"18":20,"19":21,"20":22,"21":22,"22":25,"23":26,"24":27,"25":28,"26":30,"27":30,"28":31,"29":32,"30":32,"31":33,"32":34,"33":35,"34":35,"35":35,"36":36,"37":36,"38":37,"39":37,"40":38,"41":38,"42":40,"43":40,"44":40,"45":41,"46":42,"47":42,"48":43,"49":43,"50":43,"51":43,"52":43,"53":43,"54":44,"55":45,"56":46,"57":47,"58":47,"59":49,"60":50,"61":50,"62":50,"63":50,"64":51,"65":51,"66":52,"67":54,"68":54,"69":54,"70":55,"71":55,"72":55,"73":56,"74":56,"75":57,"76":57,"77":58,"78":58,"79":58,"80":58,"81":58,"82":59,"83":59,"84":59,"85":59,"86":60,"87":60,"88":60,"89":60,"90":60,"91":61,"92":61,"93":62,"94":62,"95":62,"96":63,"97":63,"98":64,"99":64,"100":64,"101":65,"102":66,"103":67,"104":67,"105":67,"106":67,"107":67,"108":68,"109":68,"110":68,"111":69,"112":69,"113":69,"114":70,"115":71,"116":71,"117":71,"118":71,"119":71,"120":71,"121":72,"122":72,"123":72,"124":73,"125":73,"126":74,"127":74,"128":75,"129":76,"130":76,"131":77,"132":77,"133":77,"134":78,"135":78,"136":78,"137":79,"138":79,"139":79,"140":80,"141":80,"142":80,"143":81,"144":81,"145":81,"146":82,"147":82,"148":83,"149":83,"150":83,"151":84,"152":84,"153":85,"154":85,"155":85,"156":85,"157":87,"158":87,"159":88,"160":88,"161":88,"162":88,"163":88,"164":88,"165":89,"166":89,"167":89,"168":89,"169":89,"170":90,"171":91,"172":91,"173":91,"174":92,"175":92,"176":92,"177":92,"178":92,"179":92,"180":94,"181":94,"182":94,"183":95,"184":95,"185":95,"186":95,"187":95,"188":95,"189":96,"190":96,"191":97,"192":97,"193":98,"194":98,"195":98,"196":98,"197":98,"198":98,"199":99,"200":99,"201":101}; PG.start = 9;
const WALK={"1":{"every":6,"doors":{"75":"A","70":"A","65nw":"A","65sw":"B","90":"B","82":"B","110":"C","105w":"C","105s":"C","100":"D","80e":"D","80w":"E","133":"E","77":"E","92":"E","123":"E","69":"E"},"sq":{"70|75":9,"65nw|75":10,"65nw|70":2,"65sw|90":6,"65sw|82":6,"82|90":5,"105w|110":4,"105s|110":7,"105s|105w":4,"100|80e":30,"80w|92":19,"133|80w":16,"133|77":15,"133|92":10,"133|69":19,"77|80w":24,"77|92":8,"123|80w":24,"123|133":19,"123|77":7,"123|92":12,"123|69":3,"69|80w":22,"69|77":7,"69|92":12}},"2":{"every":5,"doors":{"129n":"G","140":"G","96w":"G","96e":"G","108e":"G","108s":"G","76":"G","135":"G","87":"G","74":"J","129e":"J"},"sq":{"129n|140":20,"129n|96w":17,"129n|96e":37,"129n|76":24,"129n|135":36,"129n|87":80,"140|96w":6,"140|96e":18,"140|76":5,"140|87":61,"96e|96w":23,"108e|129n":35,"108e|140":16,"108e|96w":21,"108e|96e":3,"108e|108s":10,"108e|76":12,"108e|135":6,"108e|87":46,"108s|129n":26,"108s|140":7,"108s|96w":12,"108s|96e":12,"108s|76":3,"108s|135":11,"108s|87":55,"76|96w":10,"76|96e":14,"76|87":57,"135|140":17,"135|96w":22,"135|96e":8,"135|76":13,"135|87":51,"87|96w":66,"87|96e":44,"129e|74":6}},"3":{"every":4,"doors":{"150":"K","147":"K","148":"K","153":"K","160":"K","170w":"K","170s":"K","173":"K","176":"K","179":"K","162":"K","190":"K","193":"K","198":"K","156":"K","151n":"K","151e":"K","164w":"K","164e":"K","181":"K","196w":"K","196e":"K","184":"K","187":"K","169n":"K","169w":"K"},"sq":{"150|153":29,"150|160":39,"150|170w":33,"150|170s":21,"150|173":15,"150|176":27,"150|179":42,"150|162":30,"150|190":43,"150|193":60,"150|198":60,"150|156":23,"150|151n":24,"150|151e":35,"150|164w":41,"150|164e":26,"150|181":33,"150|196w":34,"150|196e":39,"150|184":38,"150|187":44,"150|169n":47,"150|169w":46,"147|150":23,"147|148":4,"147|153":7,"147|160":17,"147|170w":11,"147|170s":17,"147|173":11,"147|176":23,"147|179":38,"147|162":26,"147|190":39,"147|193":56,"147|198":56,"147|156":19,"147|151n":20,"147|151e":31,"147|164w":19,"147|164e":22,"147|181":29,"147|196w":30,"147|196e":35,"147|184":34,"147|187":40,"147|169n":43,"147|169w":42,"148|150":22,"148|153":10,"148|160":20,"148|170w":12,"148|170s":14,"148|173":10,"148|176":20,"148|179":35,"148|162":23,"148|190":36,"148|193":53,"148|198":53,"148|156":16,"148|151n":17,"148|151e":28,"148|164w":20,"148|164e":19,"148|181":26,"148|196w":27,"148|196e":32,"148|184":31,"148|187":37,"148|169n":40,"148|169w":39,"153|160":19,"153|170w":15,"153|170s":23,"153|173":17,"153|176":29,"153|179":44,"153|162":32,"153|190":45,"153|193":62,"153|198":62,"153|156":25,"153|164w":23,"153|164e":28,"153|181":35,"153|196w":36,"153|196e":41,"153|184":40,"153|187":46,"153|169n":49,"153|169w":48,"160|170w":25,"160|170s":33,"160|173":27,"160|176":39,"160|179":54,"160|162":42,"160|190":55,"160|193":72,"160|198":72,"160|164w":33,"160|164e":38,"160|181":45,"160|196w":46,"160|196e":51,"160|184":50,"160|187":56,"160|169n":59,"160|169w":58,"170w|173":21,"170w|176":31,"170w|179":46,"170w|190":47,"170w|193":64,"170w|198":64,"170w|181":37,"170w|196w":38,"170w|196e":43,"170w|184":42,"170w|187":48,"170s|170w":25,"170s|173":9,"170s|176":13,"170s|179":28,"170s|190":29,"170s|193":46,"170s|198":46,"170s|181":19,"170s|196w":20,"170s|196e":25,"170s|184":24,"170s|187":30,"173|176":15,"173|179":30,"173|190":31,"173|193":48,"173|198":48,"173|181":21,"173|196w":22,"173|196e":27,"173|184":26,"173|187":32,"176|179":20,"176|190":21,"176|193":38,"176|198":38,"176|181":11,"176|196w":12,"176|196e":17,"176|184":16,"176|187":22,"179|190":6,"179|193":35,"179|198":35,"179|181":16,"179|196w":15,"179|196e":14,"179|184":25,"179|187":23,"162|170w":34,"162|170s":16,"162|173":18,"162|176":8,"162|179":13,"162|190":14,"162|193":31,"162|198":31,"162|164w":42,"162|164e":21,"162|181":4,"162|196w":5,"162|196e":10,"162|184":13,"162|187":15,"162|169n":18,"162|169w":17,"190|193":32,"190|198":32,"190|196w":16,"190|196e":11,"193|198":1,"193|196w":27,"193|196e":22,"156|160":35,"156|170w":27,"156|170s":9,"156|173":11,"156|176":5,"156|179":20,"156|162":8,"156|190":21,"156|193":38,"156|198":38,"156|164w":35,"156|164e":14,"156|181":11,"156|196w":12,"156|196e":17,"156|184":16,"156|187":22,"156|169n":25,"156|169w":24,"151n|153":26,"151n|160":36,"151n|170w":28,"151n|170s":6,"151n|173":12,"151n|176":16,"151n|179":31,"151n|162":19,"151n|190":32,"151n|193":49,"151n|198":49,"151n|156":12,"151n|164w":36,"151n|164e":3,"151n|181":22,"151n|196w":23,"151n|196e":28,"151n|184":27,"151n|187":33,"151n|169n":36,"151n|169w":35,"151e|153":37,"151e|160":47,"151e|170w":39,"151e|170s":21,"151e|173":23,"151e|176":13,"151e|179":28,"151e|162":16,"151e|190":29,"151e|193":34,"151e|198":34,"151e|156":13,"151e|151n":24,"151e|164w":47,"151e|164e":26,"151e|181":13,"151e|196w":14,"151e|196e":19,"151e|184":4,"151e|187":10,"151e|169n":21,"151e|169w":12,"164w|170w":19,"164w|170s":33,"164w|173":29,"164w|176":39,"164w|179":54,"164w|190":55,"164w|193":72,"164w|198":72,"164w|181":45,"164w|196w":46,"164w|196e":51,"164w|184":50,"164w|187":56,"164w|169n":59,"164w|169w":58,"164e|170w":30,"164e|170s":6,"164e|173":14,"164e|176":18,"164e|179":33,"164e|190":34,"164e|193":51,"164e|198":51,"164e|164w":38,"164e|181":24,"164e|196w":25,"164e|196e":30,"164e|184":29,"164e|187":35,"164e|169n":38,"164e|169w":37,"181|190":17,"181|193":28,"181|198":28,"181|196w":2,"181|196e":13,"181|184":10,"181|187":12,"196w|198":27,"196e|198":22,"196e|196w":12,"184|190":26,"184|193":31,"184|198":31,"184|196w":11,"184|196e":16,"184|187":7,"187|190":20,"187|193":25,"187|198":25,"187|196w":11,"187|196e":10,"169n|170w":51,"169n|170s":33,"169n|173":35,"169n|176":25,"169n|179":22,"169n|190":19,"169n|193":14,"169n|198":14,"169n|181":15,"169n|196w":14,"169n|196e":9,"169n|184":18,"169n|187":12,"169n|169w":10,"169w|170w":50,"169w|170s":32,"169w|173":34,"169w|176":24,"169w|179":21,"169w|190":18,"169w|193":23,"169w|198":23,"169w|181":14,"169w|196w":13,"169w|196e":8,"169w|184":9,"169w|187":3}}};
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const lp = (n, why) => ({t:'lp', n, why}), half = why => ({t:'lp', half:true, why}), full = why => ({t:'lp', full:true, why});
const gold = (n, why) => ({t:'gold', n, why});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k}), pflag = (k, v) => ({t:'pflag', k, v});
const exp = (n, why) => ({t:'exp', n, why});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const roll = (q, n, rows, o) => Object.assign({t:'roll', q, n, tbl:(rows||[]).map(r => [r[0], r[1], A(r[2])])}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes}, o||{}); for(const k of ['win','lose','ko','ghost']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee) f.flee = [f.flee[0], A(f.flee[1])]; return f; };
const fr = (y, n, q) => ({t:'fr', y:A(y), n:A(n), q});
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const die = x => ({t:'die', x});
const secret = (q, too, no) => ({t:'secret', q, to:String(too), no:A(no)});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const DEATH = [die()];
const DREAM = {noArmour:true, noWeapons:true};
const WAKE = [fn('dreamBack')];
def('d2', roll('Over the edge of the world: 4 to 6 and you fall back safely', 1, [[1, 3, [die('You plunge over the edge of the world.')]], [4, 6, WAKE]]));
def('d3', fight([{n:'Ragged Rogue', lp:12, dmg:1}], {first:'you', fr:false, you:DREAM, rounds:{n:3, why:'Three strikes, and the Ferryman has gone.', then:[die('The Ferryman has departed: only 14 is left.')]}, note:'Kill him in three strikes or less, or the Ferryman departs.', win:WAKE}));
def('d4', fight([{n:'very large man', lp:25, dmg:3, twice:true}], {first:'foe', fr:false, you:{noArmour:true, noMagic:true}, note:'You are so drunk he gets two bashes for every strike of yours; you have Excalibur Junior, and no armor or magic.', win:WAKE}));
def('d5', roll('Open the crystal casket safely: 5 or 6', 1, [[1, 4, [lp(-10, 'the casket shatters'), ...WAKE]], [5, 6, [roll('The gemstone: two dice of LIFE POINTS', 2, [], {heal:true, why:'the blue-green gemstone', luck:false}), ...WAKE]]]));
def('d6', ch('The Poetic Fiend demands a Limerick beginning \u2018There once was a Poet called Dan\u2026\u2019 Can you finish it in less than fifteen minutes?', ['Yes, I finished it in time', WAKE], ['No', [lp(-5, 'the Fiend fangs you'), ...WAKE]]));
def('d7', roll('The GNURLBASH spell', 2, [[2, 6, [fight([{n:'Gnurlbash Monster', lp:30, dmg:2}], {first:'foe', fr:false, you:DREAM, note:'Bare hands only.', win:WAKE})]], [7, 10, [note('The Gnurlbash Monster wanders off.'), ...WAKE]], [11, 12, [flag('gnurl'), note('The Gnurlbash Monster comes out of the Dreamtime with you, to fight one monster for you.'), ...WAKE]]]));
def('d8', roll('A fin approaching across the sago: 1 to 4 is only a cornflake', 1, [[1, 4, WAKE], [5, 6, [fight([{n:'Shark', lp:20, dmg:4}], {fr:false, you:DREAM, win:WAKE})]]]));
def('d9', roll('Climb down the well for your leg: 9 or more', 2, [[2, 8, [fn('leg')]], [9, 12, WAKE]]));
def('d10', roll('The strength of your bonds', 2, [], {k:'bonds', luck:false}), roll('Your effort: higher than the bonds and you are free', 2, [], {k:'effort'}), fn('bonds'));
def('d11', fn('coffin', {n:1}));
def('d12', roll('Lost in the fog', 1, [[1, 2, [die('You wander into the dreaded 14.')]], [3, 4, WAKE], [5, 6, [roll('Back into the Dreamtime: two dice', 2, [[2, 12, [fn('dreamGo')]]], {luck:false})]]]));
const cast = (k, q, y, n, no, noq) => ({t:'cast', k, q, y:A(y), n:A(n), no:no == null ? undefined : A(no), noq});
const OUT = (...d) => fn('walk', {d});           /* out into a corridor from one of these doors */
const BACK = fn('walkBack');                     /* back out of the door you came in by */
const POT1 = n => ({t:'fn', f:'pot1', n});       /* doses that restore one die */
const TELE = (to_, why) => fn('tele', {to:String(to_), why});
const gem = (n, why) => ({t:'fn', f:'gem', n, why});
const once = (k, ...s) => iff('!f:got_' + k, [flag('got_' + k), ...s], []);

/* the crossroads and Merlin's oak */
def('start', ch('Under the stone you kicked is a snake, and you have no weapon: Excalibur Junior is toasting his pommel at home.',
  ['Try to reason with the snake', 8], ['Run like blazes', 20], ['Strangle it with your bare hands', 30]));
def(8, ch('The snake is crawling up your leg.', ['Run after all', 20], ['Strangle it after all', 30], ['Go on reasoning with it', 40]));
def(20, ch('\u2018Stop!\u2019 roars the snake.', ['Stop', 50], ['Keep running', 60]));
def(30, note('The snake is Merlin.'), to(55));
def(40, note('The snake is Merlin, and off he strides.'), to(55));
def(50, note('Merlin! Follow him before he disappears.'), to(55));
def(60, note('The snake is Merlin, by bilocation.'), to(55));
def(55, note('Down the spiral stair inside the oak to Merlin\u2019s crystal ball.'), to(1));
def(1, note('The Table Round in uproar, and a hero needed.'), to(21));
def(21, ch('Merlin: \u2018Now we must get you prepared.\u2019',
  ['You have been on a GrailQuest adventure before: skip to 41', 41],
  ['This is your first quest: read the rules and roll your starting money', [roll('Your starting money: two dice times ten Gold Pieces', 2, [], {k:'gp', luck:false}), fn('gp10'), to(41)]]));
def(41, note('Every item you carry takes one off your SPEED (cooking utensils and food rations four, the tent five). Below half your SPEED you strike only every other turn.'),
  roll('Your basic SPEED: two dice, doubled', 2, [], {k:'spd', luck:false}), fn('speed'),
  {t:'shop', q:'Merlin\u2019s inventory: take what you like (it is free)', done:'Turn to 2 for Merlin\u2019s surprises'}, to(2));
def(2, note('Pip\u2019s Second Spell Book: P.L.O.P. (picks a lock on 6 or more), P.I.D. (shrinks you to six inches), P.A.L.S. (a vegetable turns friendly), P.I.L. (levitation, three times; indoors you bang your head) and P.O.P.S. (doubles Excalibur Junior\u2019s next damage, halves the one after). Each costs 3 LIFE POINTS and may be thrown three times.'),
  to(9));
def(9, fn('ej'), to(3));
def(3, roll('Where does Merlin\u2019s spell drop you? 2 to 6, or 7 to 12', 2, [[2, 6, 25], [7, 12, 45]]));

/* the village and the green */
const VILL = (...o) => ch('Where now?', ...o);
def(25, VILL(['North into the village', 4], ['The road westward', 10], ['The wood to the east', 42], ['Play pogolfit', 58]));
def(4, VILL(['The provisions store', 12], ['The smithy', 17], ['The church', 22], ['The apothecary\u2019s shop', 27]));
const MIS = (pr, ok) => fn('misprint', {pr:String(pr), ok:String(ok)});
def(12, note('The store is closed: gone to pogolfit.'), VILL(['The church', [MIS(21, 22)]], ['The smithy', 17], ['The apothecary', 27], ['The road west', 10], ['The wood to the east', 42], ['Join the pogolfit game', 58]));
def(17, roll('The Smith and his carthorse have fainted: revive them on 10, 11 or 12', 2, [[2, 9, [VILL(['Creep away: the road west', 10], ['The provisions store', 12], ['The church', 22], ['The apothecary', 27], ['The wood to the east', 42], ['Take the Smith\u2019s innings at pogolfit', 58])]], [10, 12, 29]]));
def(29, VILL(['Take his advice: pogolfit', 58], ['The road west', 10], ['The provisions store', 12], ['The church', 22], ['The apothecary', 27], ['The wood to the east', 42]));
def(27, roll('Apothecary Davydd, Merlin\u2019s brother, has fainted: revive him on 10, 11 or 12', 2, [[2, 9, [VILL(['Creep away: the road west', 10], ['The provisions store', [MIS(11, 12)]], ['The church', [MIS(11, 22)]], ['The smithy', 17], ['The wood to the east', [MIS(41, 42)]], ['An innings at pogolfit', 58])]], [10, 12, 18]]));
def(18, note('Davydd: try the crypt under the Village Church.'), to(22));
def(22, note('The Vicar of the Church Militant drags you in, and leads you to the crypt.'), to(6));
def(6, once('torch', item('tar torch')), note('The Clanking Vicar hands you his tar torch and leaves you to your studies.'),
  ch('The crypt.', ['Ahead, the gloomy corridor', 28], ['To your right, the archway', 13], ['To your left, the oak door with the tattered notice', 46]));
def(13, fight([{n:'Ghoul 1', lp:15, id:'g13a'}, {n:'Ghoul 2', lp:15, id:'g13b'}, {n:'Ghoul 3', lp:15, id:'g13c'}], {fr:false, note:'They attack one after the other. No Ghoul has ever given a Friendly Reaction.', win:7}));
def(7, once('ruby7', gem(500, 'a ruby')), ch('Three Ghouls to your credit, and a ruby worth 500 Gold Pieces.', ['The corridor', 28], ['The door in the other chamber', 46]));
def(46, ch('CRYPT OF THE FIEND (Please Knock).', ['Knock politely and go in', 37], ['The archway after all', 13], ['The gloomy corridor', 28]));
def(37, secret('The plaque on the casket is a formula. Work it out and it gives the Section to turn to.', 44, [die('You cannot solve it, and starve in the marble crypt.')]));
def(44, note('Use the blank page in your book to design the Fiend\u2019s poster.'), ch('Have you drawn the poster?', ['Show it to the Fiend', 53]));
def(53, once('g53', gold(100, 'the Fiend\u2019s purse')), ch('Find the magic gold piece: which GrailQuest adventure is this for you?', ['My first', 48], ['My second', 49], ['My third', 61]));
def(48, roll('Find the magic coin: 11 or 12', 2, [[2, 10, 62], [11, 12, 54]]));
def(49, roll('Find the magic coin: 9 or more', 2, [[2, 8, 62], [9, 12, 54]]));
def(61, roll('Find the magic coin: 7 or more', 2, [[2, 6, 62], [7, 12, 54]]));
def(54, once('coin', item('magic coin')), note('Throw the coin in combat: +5 damage every time you hit with sword or spell. It comes back after every fight.'), to(6));
def(62, note('No magic coin, but 100 Gold Pieces.'), to(6));
def(28, note('Up the long corridor to a door barred on the inside.'), to(24));

def(10, ch('The road forks.', ['South, the potholed road', 15], ['North-west, into the mountains', 32]));
def(15, roll('The lion\u2019s two dice', 2, [], {k:'lion', luck:false}), roll('Your two dice: higher than the lion and you escape', 2, [], {k:'mine'}), fn('lionRun'));
def(38, note('The lion misses. There is no turning back.'), to(35));
def(35, roll('Merlin\u2019s transportation spell: 1 to 3, or 4 to 6', 1, [[1, 3, 4], [4, 6, 45]]));
def(52, note('You have outrun the lion, and find yourself back in the village.'), to(4));
def(32, fight([{n:'Brown Bear', lp:50, dmg:2, id:'bear'}], {hug:true, note:'Its claws do +2; every third round it hugs you for +4.', win:43}));
def(43, iff('!has:Tinglering', [item('Tinglering')]), note('A tinglering, and it will never come off.'), to(4));

def(42, ch('A gloomy, brooding wood, full of slithering and cackling.', ['Take the path into the wood', 19], ['Back to the village: pogolfit', 58], ['The church', [MIS(11, 22)]], ['The apothecary', 27], ['The smith', 17], ['The provisions store', 12]));
def(19, ch('A stockade: EXPERIMENTAL AREA: KEEP OUT, with an insignia.', ['You have adventured through The Castle of Darkness: look at the insignia', 23], ['Enter the stockade', 33], ['Press on into the wood', 39], ['Back to the village', 4]));
def(23, ch('Ansalom\u2019s crest.', ['Enter the stockade', 33], ['Deeper into the woods', 39], ['Back to the village', 4], ['A game of pogolfit', 58]));
def(33, roll('Savage Chickens! Only a 12 saves you', 2, [[2, 11, 14], [12, 12, 19]]));
def(39, note('You hack your way through, back to the green.'), to(25));
def(58, note('The Scots visitors\u2019 caber drives you into the turf.'), to(34));
def(34, note('Through the tunnels to the light.'), to(24));

def(45, ch('A tiny island in a glassy lake, a tree, and a gorilla lumbering towards you.', ['Climb the tree', 5], ['Dive in and swim for shore', 11], ['Try for a Friendly Reaction', [fr(26, [fn('gorillaNoFR')])]], ['Fight the beast', 51]));
def(5, ch('A second Gorilla in its nest, and the first climbing after you.', ['Fight both Gorillas', 51], ['Try for a Friendly Reaction', [fr(26, [fn('gorillaNoFR')])]], ['Throw yourself on their mercy', 56]));
def(26, ch('The dice say friendly. Do you trust them?', ['Fight the Gorilla anyway', 51], ['Stay friendly', 56]));
def(51, die('You lose a fight with a Gorilla.'));
def(56, note('You throw down your sword, and are kissed by a gorilla.'), to(64));
def(64, ch('\u2018Uungh!\u2019', ['Try sign language', 31], ['Give up, dive in and swim for shore', 11]));
def(31, secret('The Gorilla draws a picture in the sand. Work out where it tells you to go.', 16, [to(64)]));
def(16, ch('The nest, and a spinning top with a whip.', ['Spin the top', 36], ['Dive into the lake from the treetop', 11]));
def(36, note('You spin and spin.'), to(25));
def(11, die('The lake is solid glass, harder than your head.'));

/* the Gateway */
def(24, ch('The Gateway to the Ghastly Kingdom of the Dead, and a Thing in it.', ['Saunter up and close the Gate', 47], ['Attack the Thing first', 57], ['Ask Excalibur Junior', 63]));
def(63, note('EJ thinks you should go home to Camelot.'), to(24));
def(47, note('The Thing pulls you inside.'), to(59));
def(57, note('The Thing runs, and you chase it.'), to(59));
def(59, flag('kingdom'), note('A 40-foot chamber with no door, and a scrap of parchment in the south-western corner.'), to(65));

/* Level I */
def(65, fn('k65'), ch('Room 65: four secret doors on the map.', ['The secret door north-east, into 125', 125], ['The secret door south-east, into 85', 85], ['The secret door north-west, into the corridor', [OUT('65nw')]], ['The secret door south-west, into the corridor', [OUT('65sw')]]));
def(125, once('g125', gold(10, 'in the straw')), note('A dead adventurer\u2019s bones.'), to(65));
def(85, roll('Are you stuck in the web? 1 to 4 and you are not', 1, [[1, 4, [fight([{n:'Great Danish Spider', lp:15, hit:5, dmg:2, id:'spider85'}], {fr:false, ejDmg:-1, note:'No Surprise on either side. EJ is afraid of Spiders: one less damage.', win:65})]], [5, 6, [die('Stuck fast in the web.')]]]));
def(75, ch('Room 75 is full of smoke, and the map shows no other door.', ['Risk searching for a secret door', 67], ['Back to the corridor', [OUT('75')]]));
def(67, fn('tenth'), ch('A brazier of laburnum leaves, and the smoke is getting thicker.', ['Go on searching', 139], ['Back to the corridor', [OUT('75')]]));
def(139, die('You are a glutton for punishment.'));
def(70, ch('A glittering emerald as large as a duck egg on the throne.', ['Snaffle the emerald', 128], ['Back to the corridor', [OUT('70')]]));
def(128, iff('!has:cursed emerald', [item('cursed emerald')]), note('It is cursed: from now on take 4 off every damage you score.'), OUT('70'));
def(90, fn('ants'));
def(110, fn('wm', {lv:1}), ch('Room 110 has three doors.', ['North, into 90', [fn('door', {d:'90i'}), to(90)]], ['East, into the corridor', [OUT('110')]], ['South, into 95', 95]));
def(95, roll('The floor drops away: two dice of damage', 2, [], {hurt:true, why:'the fall into the pit'}), fn('pit95'));
def(105, fn('cross105'));
def(82, note('An empty room, and no Wandering Monster.'), ch('Room 82 has two doors.', ['West, into the corridor', [OUT('82')]], ['South, into 97', 97]));
def(97, ch('Room 97: a cricket frying a fish supper.', ['Talk to the cricket with your clickstick', 68, 'has:Clickstick'], ['North, into 82', 82], ['East, into 115', 115], ['South, into 100', 100], ['West, into 120', 120]));
def(68, once('cricket', {t:'count', k:'pot', n:6}), note('The cricket makes you a six-dose healing potion (two dice a dose), and suggests you look in 80.'), to(97));
def(115, ch('An oak chest, banded in brass.', ['Open it: 2 to 6, or 7 to 12', [roll('Open the chest', 2, [[2, 6, 73], [7, 12, 134]])]], ['Leave by the door you came in', 97]));
def(73, flag('poison1'), once('c73', gold(50, 'in the chest'), item('hunk of cheese', 'old boot (left foot)')), note('A poison needle: you lose 1 LIFE POINT for every 10 feet you travel until you are cured. Sleeping and healing do not cure it.'), to(115));
def(134, once('c134', gold(50, 'in the chest')), fn('lightSpell'), note('A scroll of the superior Light Spell: one LIFE POINT, light for the rest of the adventure, even after death.'), to(97));
const SHARK = fight([{n:'Shark', lp:20, hit:5, dmg:4, id:'shark'}], {fr:false, win:[once('teeth', item('powdered shark teeth')), note('Powdered, the teeth cure poison.'), to(97)]});
const COLD120 = roll('The cold: 1 or 2 and you freeze', 1, [[1, 2, [die('You freeze.')]], [3, 6, [SHARK]]]);
def(120, roll('You fall into the pool: 1, 2 or 3 and you drown', 1, [[1, 3, [die('You drown.')]], [4, 6, [COLD120]]]));
def(100, fight([{n:'the Little Old Lady Monster', lp:50, hit:3, dmg:3, id:'oldlady', hitAfter:6}], {fr:false, note:'A lethal rolling pin (+3). She hits on 3 in the first round, then needs 6.', win:136}));
def(136, once('key', item('Key to the Gateway')), note('The Key to the Gateway of the Ghastly Kingdom of the Dead!'), ch('Room 100 has two doors.', ['North, into 97', 97], ['East, into the corridor', [OUT('100')]]));
def(80, fn('k80'), ch('Room 80: broken furniture, and a second map.', ['The door east, into the corridor', [OUT('80e')]], ['The secret door west, into the corridor', [OUT('80w')]], ['The secret door east', 72]));
def(72, ch('A greenhouse of pot plants, and a scruffy old fool with a pitchfork.', ['Leap on him: an automatic surprise attack', 103], ['Take a chance that he is harmless', 132]));
def(103, fight([{n:'scruffy old man', lp:7, hit:8, id:'oldman'}], {first:'you', fr:false, note:'He is short-sighted and his pitchfork is blunt: dice damage only.', win:111}));
def(111, fight([{n:'Pot Plant 1 (poisonous)', lp:12, hit:5, veg:true, id:'pp1', kill3:true}, {n:'Pot Plant 2', lp:12, hit:5, veg:true, id:'pp2'}, {n:'Pot Plant 3', lp:12, hit:5, veg:true, id:'pp3'}, {n:'Pot Plant 4', lp:12, hit:5, veg:true, id:'pp4'}],
  {fr:false, note:'Dice damage only. Three hits from the poisonous one kill you outright.', win:[note('Through the secret door: the only way out.'), to(80)]}));
def(132, once('weed', item('patent weed-killer'), {t:'count', k:'weed', n:3}), note('Weed-killer: double damage the first time you hit a vegetable monster; three applications. The way is guarded by the Black Knight himself.'), to(80));
def(133, ch('Two armored guards at the door marked TREASURE ROOM.', ['Get past them to 66', [fight([{n:'Guard 1', lp:15, arm:3, dmg:3, id:'guard1'}, {n:'Guard 2', lp:15, arm:3, dmg:3, id:'guard2'}], {bribe:3, fr:false, note:'Swords (+3); their fine armor takes 3 off your damage.', win:66})]], ['Leave them alone: back to the corridor', [OUT('133')]]));
def(66, iff('f:bribe66', [], [ch('The Nerd wants treasure from you, or he rings his bell.', ['Bribe him 100 Gold Pieces', [{t:'bribe', cost:100, y:[note('You may leave the room safely.'), to(133)], n:[flag('bribe66'), to(66)]}], 'gold>=100'], ['Let him ring the bell', 101], ['Hack him into Nerd cubes', 124])]),
  ch('The bribe was refused.', ['Let him ring the bell', 101], ['Hack him into Nerd cubes', 124]));
def(124, roll('Can you strike before he rings? 4 to 6', 1, [[1, 3, 101], [4, 6, [fight([{n:'the Nerd', lp:20, id:'nerd'}], {first:'you', fr:false, stiletto:true, note:'His stiletto paralyzes: each time he hits you, you miss one strike back.', win:[once('g124', gold(100, 'in his boot')), to(133)]})]]]));
def(101, iff('has:Tinglering', [to(127)], [fight([{n:'the Nerd', lp:20, hit:8, dmg:5, id:'nerd'}, {n:'the Djinn', lp:100, hit:5, dmg:3, id:'djinn101', djinn:true}], {fr:false, note:'Neither will take a bribe now.', win:133})]));
def(127, flag('djinnSlave'), item('the Djinn of the Tinglering'), note('Rub the Tinglering in a fight and the Djinn fights for you: 100 LIFE POINTS, hits on 5, +3. Only three fights in an adventure.'), to(133));
def(69, ch('A cold room of glittering crystals, colder than ice, and a purple curtain.', ['Race for the curtain: more than 3', [roll('Race for the curtain', 2, [[2, 3, [die('You freeze into a block of pink and green ice.')]], [4, 12, 138]])]], ['Back out into the corridor', [OUT('69')]]));
def(138, iff('has:Key to the Gateway', [ch('A locked door, and stairs going down.', ['Unlock it and take the stairs down', 71], ['Back the way you came', [OUT('69')]])], [note('Only the Key to the Gateway unlocks this door.'), OUT('69')]));
def(77, ch('An unguarded chest.', ['Risk opening it', 104], ['The north-western door, to 92', 92], ['The southern door, into the corridor', [OUT('77')]]));
def(104, ch('No trap: a vial of light blue liquid that smells of old socks.', ['Taste it', 141], ['The north-eastern door, to 92', 92], ['The southern door, into the corridor', [OUT('77')]]));
def(141, fn('antidote'), ch('It is an antidote.', ['The north-eastern door, to 92', 92], ['The southern door, into the corridor', [OUT('77')]]));
def(92, roll('The magic mirrors: have you the willpower to look away? 7 or more', 2, [[2, 6, 109], [7, 12, 130]]));
def(109, die('Your gaze is locked on the mirror.'));
def(130, fn('twisted'));
def(123, ch('A man eating a screaming carrot, and three notices.', ['Rescue the carrot', 112], ['Ignore it all and find a saner room', 143], ['Play your xylophone', 149, 'has:Xylophone']));
def(112, ch('EJ: \u2018It looks like a vampire carrot to me.\u2019', ['Rescue the carrot anyway', 145], ['Back to 123', 123]));
def(145, ch('A Wand of Incredible Destruction.', ['Face it for the carrot', 158], ['Back to 123', 123]));
def(158, note('The wand has run out; the carrot fangs you, and your LIFE POINTS drain away.'), cast('pals', 'Your one chance: throw P.A.L.S.', [fn('carrot')], [die('The Vampire Carrot\u2019s last bite.')], [die('The Vampire Carrot\u2019s last bite.')], 'You cannot throw it'));
def(143, ch('This is none of your business.', ['The door to 92', 92], ['The door into the corridor', [OUT('123')]]));
def(149, ch('\u2018You\u2019ll attract an ampitherian.\u2019', ['Keep playing', 114], ['Stop: back to 123', 123]));
def(114, fight([{n:'Ampitherian', lp:50, dmg:3, id:'amp'}], {fr:false, note:'It hates xylophone players.', win:[ch('The man and the carrot have fled.', ['The door to 92', 92], ['The other door, into the corridor', [OUT('123')]])]}));

/* Level II */
def(71, fight([{n:'Giant Spider', lp:13, id:'spider71'}], {first:'foe', bribe:3, fr:false, row:{n:3, why:'You are lethally poisoned.'}, rowYou:true, note:'Three bites in a row without you hitting back poison you lethally.', win:74}));
def(74, flag('lv2'), note('Here Wandering Monster rolls come every 50 feet.'), ch('Room 74: bones, and a sketch map pinned to the wall.', ['Try the door in the south wall', [OUT('74')]], ['Back up the stairs to 138 and Level I', 138]));
def(129, fn('maze', {r:'129'}));
const MZ = r => def(r, fn('maze', {r:String(r)}));
for(const r of [78, 79, 83, 84, 86, 88, 89, 91, 93, 98, 106, 118, 121]) MZ(r);
def(144, fn('k144'));
def(140, fn('zapper'));
def(96, fn('pit96'));
def(108, ch('Two Golls and an infernal machine: DETONATION IMMINENT.', ['Switch off the machine first, and take their free hits', [fn('gollHits')]], ['Fight the Golls first', 116]));
def(116, die('BOOM!'));
def(137, once('p137', {t:'fn', f:'pot1', n:6, why:'the machine\u2019s six-dose potion'}), fight([{n:'Goll 1', lp:10, dmg:1, id:'goll1'}, {n:'Goll 2', lp:10, dmg:1, id:'goll2'}], {fr:false, win:[ch('Either door out.', ['The east door, into the corridor', [OUT('108e')]], ['The south door, into the corridor', [OUT('108s')]])]}));
def(76, ch('A den of Manticores!', ['Throw your blue powder and run back to the corridor', [drop('Blue powder'), OUT('76')], 'has:Blue powder'], ['Run: 7 or more and you get back to 129', [roll('Run from the Manticores', 2, [[2, 6, [die('The Manticores rip you to pieces.')]], [7, 12, 129]])]],
  ['Fight the Manticores', [fight([{n:'Mum Manticore', lp:30, dmg:3, id:'mmum'}, {n:'Dad Manticore', lp:25, dmg:3, id:'mdad'}, {n:'Little Baby Manticore', lp:15, dmg:3, id:'mbaby', baby:true}], {bribe:2, bribeEach:true, fr:false, note:'Little Baby hurls a Fireball like yours as soon as either parent is killed.', win:107})]]));
def(107, once('c107', gold(150, 'in the chest'), item('collapsible shield')), note('A magic collapsible shield: it stops every third blow that would hit you, and weighs nothing.'), OUT('76'));
def(87, ch('Room 87: stairs down, and three doors.', ['Take the stairs down', 150], ['South, into the corridor', [OUT('87')]], ['North, into 113', 113], ['East, into 102', 102]));
def(113, fn('wizard'));
def(142, once('res', item('Resurrection Spell')), note('Resurrection: the one spell you can cast when you are dead. 10 or more on two dice and you rise with all your LIFE POINTS; then no other spells for three sections or until you Sleep.'), ch('Two southern doors.', ['To 102', 102], ['To 87', 87]));
def(102, fn('minches'));
def(126, fn('botas'));
def(146, once('s146', item('key to 126', 'healing scroll', 'Minch charm')), note('The scroll: a healing spell (two dice), a charm that keeps Minches away, and: GO TO 87.'), to(87));
def(135, ch('A Spif rooted in the floor.', ['Risk cutting off its head for the seeds', 165], ['Back into the corridor', [OUT('135')]], ['On to 81', 81]));
def(165, roll('Cut off the Spif\u2019s head: 10, 11 or 12', 2, [[2, 9, [die('The Spif vibrates: you flow away as brackish water.')]], [10, 12, [roll('How many seeds?', 1, [], {k:'seeds', luck:false}), fn('seeds'), ch('Out of here.', ['The door north, into the corridor', [OUT('135')]], ['The door south, into 81', 81])]]]));
def(81, ch('A long thin room inside the chamber, its doors guarded by Winzings.', ['Enter 117 past a Winzing', [fight([{n:'Winzing', lp:15, hit:7, dmg:1, id:'winzing'}], {fr:false, win:117})]], ['Back to 135', 135]));
def(117, fn('pitDie', {n:1, to:'94'}));
def(94, fn('pitDie', {n:1, to:'122'}));
def(122, fn('pitDie', {n:1, to:'131'}));
def(131, fn('pitDie', {n:2, to:'99'}));
def(99, fn('pitDie', {n:2, to:'119'}));
def(119, TELE(87, 'You are teleported to 87.'));
def(150, flag('lv3'), note('A plan of Level III on a blackboard. Here Wandering Monster rolls come every 40 feet.'), ch('The foot of the stairs.', ['Up the stairs to 87', 87], ['Along the spiral corridor', [OUT('150')]]));

/* Level III */
def(153, TELE(150, 'A whirlwind teleports you back to 150.'));
def(160, TELE(147, 'A whirlwind teleports you to 147.'));
def(167, TELE(74, 'A whirlwind teleports you back to 74.'));
def(176, TELE(80, 'A whirlwind teleports you back to 80.'));
def(181, TELE(164, 'A whirlwind teleports you to 164.'));
def(184, TELE(87, 'A whirlwind teleports you to 87.'));
def(193, TELE(200, 'A whirlwind teleports you to 200.'));
def(196, TELE(198, 'A whirlwind teleports you to 198.'));
def(147, fight([{n:'Gerofla', lp:40, id:'gerofla', twice:true}], {fr:false, note:'Two heads: it strikes twice for each of your strikes; dice damage only.', win:152}));
def(152, ch('A battered brass lamp in the junk.', ['Rub it', 177], ['Open it up', 186], ['Light it', 199]));
def(177, note('Your name is Pip, not Aladdin.'), to(152));
def(186, ch('Perfumed oil in it.', ['Keep it and leave by the southern door', [iff('!has:brass lamp', [item('brass lamp')]), once('lamp', fn('lamp')), OUT('147')]], ['Chuck it away and leave by the southern door', [OUT('147')]], ['The eastern door, into 167', 167], ['Light the lamp', 199]));
def(199, iff('!has:brass lamp', [item('brass lamp')]), once('lamp', fn('lamp')), note('Lit before an encounter, its smoke takes 3 off every damage against you; oil for six uses.'), ch('Out of here.', ['The southern door, into the corridor', [OUT('147')]], ['The eastern door, into 167', 167]));
def(148, roll('Poison gas! 9 or more and you get out', 2, [[2, 8, [die('The poison gas.')]], [9, 12, [lp(-1, 'the poison gas'), OUT('148')]]]));
def(170, ch('A chessboard floor, and a dying adventurer\u2019s riddle.', ['Step on the black squares', 163], ['Step on the white squares', 195]));
def(163, die('The black squares are a teleport to 14.'));
def(195, once('p195', POT1(1)), note('A healing potion worth a die of LIFE POINTS on a safe square.'), ch('Out of here.', ['The western door', [OUT('170w')]], ['The southern door', [OUT('170s')]]));
def(173, ch('Three giant Ghouls of Ghoul Mensa: Yvan is a sailor, Truoc a lawyer. What is Ymra?', ['A Doctor', 166], ['A Soldier', 192], ['A Merchant', 178], ['A Dentist', 188]));
const GHOULS = () => fight([{n:'Ghoul Yvan', lp:30, hit:5, dmg:4, id:'gy'}, {n:'Ghoul Truoc', lp:30, hit:5, dmg:4, id:'gt'}, {n:'Ghoul Ymra', lp:30, hit:5, dmg:4, id:'gm'}], {fr:false, win:[ch('Out of here.', ['The western door, into the corridor', [OUT('173')]], ['The eastern door', [fn('east173')]])]});
def(166, GHOULS()); def(178, GHOULS()); def(188, GHOULS());
def(192, iff('!has:Ghoul Mensa locket', [item('Ghoul Mensa locket')]), ch('Honorary Member of Ghoul Mensa. Free legal advice: don\u2019t go into 176.', ['Go into 176 through the eastern door', 176], ['The western door, into the corridor', [OUT('173')]]));
def(179, ch('Seven military Dwarves and a marching problem.', ['13 miles', 168], ['12 miles', 171], ['16 miles', 174], ['24 miles', 191], ['20 miles', 183]));
const DWARVES = () => fight([1, 2, 3, 4, 5, 6, 7].map(i => ({n:i === 1 ? 'the Sergeant Major Dwarf' : `Dwarf ${i}`, lp:20, hit:5, dmg:3, id:'dw' + i})), {first:'foe', fr:false, note:'Each Dwarf gets a Surprise attack in its fury.', win:[flag('dwarves'), ch('Out of here.', ['The western door, to 176', 176], ['The eastern door, into the corridor', [OUT('179')]])]});
def(168, DWARVES()); def(171, DWARVES()); def(174, DWARVES()); def(183, DWARVES());
def(191, flag('dwarves'), once('polish', item('Spit\u2019n\u2019Polish'), {t:'count', k:'polish', n:6}), note('Spit\u2019n\u2019Polish: +2 damage in a fight, enough for six fights.'), ch('The Dwarves march off to the Black Knight.', ['Follow them by their secret route to 200', 200], ['The western door, to 176', 176], ['The eastern door, into the corridor', [OUT('179')]]));
def(162, ch('A great many sealed urns.', ['Open them: roll one die', [roll('How many urns do you open?', 1, [], {k:'urns', luck:false}), to(154)]], ['Leave by the double doors south', [OUT('162')]]));
def(154, iff('has:Tinglering', [note('You wave the Tinglering at the Djinns and leave.'), flag('djinns'), OUT('162')], [fn('urnDjinns')]));
def(164, ch('A zone of darkness that no light dispels, 50 feet in.', ['Fumble your way in', 155], ['Back out the door you came in', [BACK]]));
def(155, fight([{n:'the Thing in the dark', lp:40, hit:7, dmg:3, id:'darkthing'}], {first:'foe', fr:false, you:{hit:7}, dark:true, note:'You both need 7 to hit in the darkness.', win:159}));
def(159, once('g159', gold(300, 'in a leather bag')), note('No door into 200 along the wall.'), ch('Either northern door.', ['The western one', [OUT('164w')]], ['The eastern one', [OUT('164e')]]));
def(156, fn('vampires'));
def(151, ch('A statue of Superfrog wearing an amulet, and a note from the Poetic Fiend.', ['Take the amulet', 157], ['The northern door, into the corridor', [OUT('151n')]], ['The eastern door, into the corridor', [OUT('151e')]], ['The other northern door, to 156', 156]));
def(157, once('amulet', item('teleport amulet'), {t:'count', k:'amT', n:3}, {t:'count', k:'amB', n:6}), note('The amulet: up to three teleports to any section you have visited, and six times it can stop a teleport.'),
  ch('Out of here.', ['The northern door, into the corridor', [OUT('151n')]], ['The eastern door, into the corridor', [OUT('151e')]], ['The door to 156', 156], ['Teleport now to a section you have visited', [fn('amuletGo', {back:true})]]));
def(169, ch('Caged. Gnome Crippen\u2019s invitations: how few?', ['Four', 161], ['Two or three', 185], ['One', 197]));
def(161, die('You rot in the cage.')); def(185, die('You rot in the cage.'));
def(197, ch('Crippen tosses you the key.', ['The northern door, into the corridor', [OUT('169n')]], ['The western door, into the corridor', [OUT('169w')]]));
def(187, ch('A pair of gold-rimmed spectacles.', ['Wear them', 172], ['Leave them: back to the corridor', [OUT('187')]]));
def(172, iff('!has:gold-rimmed spectacles', [item('gold-rimmed spectacles')]), note('With these you can see invisible things.'), OUT('187'));
def(190, ch('An empty octagonal room.', ['Inspect it with your special spectacles', 175, 'has:gold-rimmed spectacles'], ['Search it thoroughly', 180], ['Back to the corridor', [OUT('190')]]));
def(175, fight([1, 2, 3].map(i => ({n:`Ghost ${i}`, lp:10, dmg:1, id:'gh' + i})), {fr:false, win:182}));
def(180, lp(-4, 'something bashes you'), lp(-1, 'something else'), fight([1, 2, 3].map(i => ({n:`invisible Ghost ${i}`, lp:10, dmg:1, id:'gh' + i})), {fr:false, you:{hit:8}, miss3:true, note:'They are invisible: you need 8, and miss every third strike.', win:[OUT('190')]}));
def(182, once('wand', roll('A fireball wand: how many fireballs?', 1, [], {k:'wand', luck:false}), fn('wand')), OUT('190'));
def(198, ch('The lair of the deadly Maths Teacher: a cat kills a rat in a minute; how long for 100,000 rats?', ['100,000 minutes', 194], ['Not that', 189]));
def(194, note('He suffers a heart attack; you take the key.'), OUT('198'));
def(189, iff('!has:free pass to 200', [item('free pass to 200')]), ch('A free pass to the Black Knight\u2019s lair.', ['Use it: go to 200', 200], ['Leave by the northern door', [OUT('198')]]));
def(200, fn('final'));
def(201, end('win', 'The Black Knight is down, the Gateway is locked, and Camelot will knight you: Sir Pip!'));
def(14, fn('dead14'));
/* ---------- the four maps of the Ghastly Kingdom ---------- */
const DOORTO = {'75':'75', '70':'70', '65nw':'65', '65sw':'65', '90':'90', '82':'82', '110':'110', '105w':'105', '105s':'105', '100':'100', '80e':'80', '80w':'80',
  '133':'133', '77':'77', '92':'92', '123':'123', '69':'69',
  '129n':'thru129', '140':'140', '96w':'96', '96e':'96', '108e':'108', '108s':'108', '76':'76', '135':'135', '87':'87', '74':'74', '129e':'129',
  '150':'150', '147':'147', '148':'148', '153':'153', '160':'160', '170w':'170', '170s':'170', '173':'173', '176':'176', '179':'179', '162':'162', '190':'190', '193':'193', '198':'198',
  '156':'156', '151n':'151', '151e':'151', '164w':'164', '164e':'164', '181':'181', '196w':'196', '196e':'196', '184':'184', '187':'187', '169n':'169', '169w':'169'};
const DOORLBL = {'65nw':'the north-western secret door of 65', '65sw':'the south-western secret door of 65', '105w':'the western archway of 105', '105s':'the southern archway of 105',
  '80e':'the eastern door of 80', '80w':'the western secret door of 80', '129n':'the northern door of 129 (you have solved the maze)', '96w':'the western door of 96', '96e':'the eastern door of 96',
  '108e':'the eastern door of 108', '108s':'the southern door of 108', '129e':'the eastern door of 129', '150':'the foot of the stairs, 150', '170w':'the western door of 170', '170s':'the southern door of 170',
  '151n':'the northern door of 151', '151e':'the eastern door of 151', '164w':'the western door of 164', '164e':'the eastern door of 164', '196w':'the western door of 196', '196e':'the eastern door of 196',
  '169n':'the northern door of 169', '169w':'the western door of 169'};
const lvOf = d => [1, 2, 3].find(l => WALK[l].doors[d] != null);
const sqOf = (l, a, b) => WALK[l].sq[a < b ? a + '|' + b : b + '|' + a];
const ROOMDOORS = {'75':['75'], '67':['75'], '70':['70'], '128':['70'], '76':['76'], '148':['148'], '164':['164w', '164e'], '90':['90'], '110':['110']};
const WM = {
  1:[[8, 'Animated Skeleton', 1, 20, 6, 1, 10], [9, 'Nerd', 2, 11, 7, 2, 10], [10, 'Orc', 2, 12, 6, 2, 15], [11, 'Kobold', 4, 8, 7, 1, 5], [12, 'Creeping Jello', 1, 30, 5, 4, 30]],
  2:[[7, 'Medusa', 1, 30, 7, 2, 15], [8, 'Poison Dwarf', 2, 15, 6, 1, 10], [9, 'Goll', 2, 15, 5, 2, 15], [10, 'Triffid', 2, 30, 8, 4, 15], [11, 'Scrat', 5, 10, 7, 1, 25], [12, 'Creeping Semolina', 1, 35, 6, 4, 80]],
  3:[[7, 'Them', 1, 20, 5, 5, 150], [8, 'Vampire Bat', 5, 6, 3, 1, 0], [10, 'Perman', 3, 15, 5, 2, 100], [11, 'Tubarino', 2, 30, 6, 1, 150], [12, 'Creeping Sago', 1, 70, 6, 2, 500]]};
function wmFight(lv, v){
  const r = WM[lv].find(x => x[0] === v);
  if(lv === 3 && v === 6) return [note('A pit trap!'), roll('Two dice of LIFE POINTS lost', 2, [], {hurt:true, why:'the pit trap', luck:false})];
  if(lv === 3 && v === 9) return [note('A spike trap!'), roll('Two dice of LIFE POINTS lost', 2, [], {hurt:true, why:'the spike trap', luck:false}), fn('spikePoison')];
  if(!r) return [note('No Wandering Monster.')];
  const [, n, k, lp_, hit, dmg, g] = r, foes = [];
  for(let i = 1; i <= k; i++) foes.push({n:k > 1 ? `${n} ${i}` : n, lp:lp_, hit, dmg, veg:n === 'Tubarino', medusa:n === 'Medusa'});
  return [fight(foes, {fr:false, wm:true, note:`Wandering Monsters${k > 1 ? ': they attack one after the other' : ''}. They cannot be bribed and are never friendly.${n === 'Medusa' ? ' A throw of 12 by the Medusa paralyzes you for four rounds.' : ''}`,
    win:g ? [gold(g * k, `the ${k > 1 ? n + 's\u2019' : n + '\u2019s'} gold`)] : []})];
}
const lit = c => (((c.inv || []).includes('tar torch') && !(c.sf.rul && c.sf.rul.rTorch === 'b')) || !!(c.pp || {}).light || !!(c.g && c.g.fight && c.g.fight.lampLit));
const LOAD = {'Cooking utensils':4, 'Food rations':4, 'Tent':5, 'collapsible shield':0, 'Excalibur Junior':0, 'Dragonskin jacket':0, 'Tinglering':0, 'the Djinn of the Tinglering':0, 'Resurrection Spell':0};
const load = c => (c.inv || []).reduce((a, x) => a + (LOAD[x] != null ? LOAD[x] : 1), 0) + (num(c.pot) > 0 ? 1 : 0) + (num(c.pot1) > 0 ? 1 : 0) + (num(c.anti) > 0 ? 1 : 0) + (num(c.seeds) > 0 ? 1 : 0);
const speed = c => num(c.spd0) - load(c);
const slow = c => num(c.spd0) > 0 && speed(c) * 2 < num(c.spd0);
const MAZE = {'129':[['North', '78'], ['West', '83'], ['East, into the corridor', 'E']], '78':[['South', '129'], ['West', '118']], '79':[['East', '121'], ['South', '98'], ['West', '88']], '83':[['East', '129'], ['North', '118'], ['West', '89']],
  '84':[['East', '98'], ['North', '88'], ['West', '91']], '86':[['North', '121'], ['East', '89'], ['West', '98']], '88':[['East', '79'], ['South', '84'], ['West', '106']], '89':[['North', '93'], ['East', '83'], ['West', '86']],
  '91':[['East', '84'], ['North', '106'], ['West', '129']], '93':[['South', '89'], ['East', '118'], ['West', '121']], '98':[['East', '86'], ['North', '79'], ['West', '84']],
  '106':[['East', '88'], ['North', '144'], ['West', '78'], ['South', '91']], '118':[['East', '78'], ['South', '83'], ['West', '93']], '121':[['South', '86'], ['East', '93'], ['West', '79']]};
const DOORS102 = {'87':'w', '113':'n', '126':'s'}, SQ102 = {'w|n':3, 'n|w':3, 'w|s':2, 's|w':2, 'n|s':2, 's|n':2};
const MAGIC = ['Tinglering', 'magic coin', 'collapsible shield', 'teleport amulet', 'brass lamp', 'gold-rimmed spectacles', 'Luckstone', 'double-headed copper coin', 'globule wand', 'magic duck', 'ebony wand', 'the Orb of the Dragonmaster', 'patent weed-killer', 'Spit\u2019n\u2019Polish', 'Minch charm'];
const FN = {
  gp10(c, st, H){ const v = H.num(c.sf.gp) * 10; c.gold = H.num(c.gold) + v; H.say(c, `${v} Gold Pieces.`); },
  speed(c, st, H){ c.spd0 = H.num(c.sf.spd) * 2; H.say(c, `Your basic SPEED is ${c.spd0}.`); },
  ej(c, st, H){ if(!H.has(c, 'Excalibur Junior')) c.inv.push('Excalibur Junior'); H.say(c, 'Merlin plucks Excalibur Junior out of thin air: 4 or more to hit, +5 damage.'); },
  gem(c, st, H){ c.gems = H.num(c.gems) + st.n; H.say(c, `+${st.why} worth ${st.n} Gold Pieces (gems now ${c.gems}).`); },
  misprint(c, st, H){ const asPr = H.test(c, 'rul:rMis=b'); return [to(asPr ? st.pr : st.ok)]; },
  lionRun(c, st, H){ const l = H.num(c.sf.lion), m = H.num(c.sf.mine); H.say(c, `The lion ${l}, you ${m}.`); return [to(l >= m ? 38 : 52)]; },
  gorillaNoFR(c, st, H){ H.say(c, 'No Friendly Reaction.'); return c.g.sec === '5' ? [ch('The Gorillas are on you.', ['Fight both Gorillas', 51], ['Throw yourself on their mercy', 56])] : [ch('The gorilla is lumbering towards you.', ['Climb the tree', 5], ['Dive into the lake and swim for shore', 11], ['Fight the beast', 51])]; },
  k65(c, st, H){ c.sf.lv = 1; if(!c.sf.saw65){ c.sf.saw65 = 1; H.say(c, 'Level I: in the corridors, a Wandering Monster roll for every 60 feet (six squares).' + (lit(c) ? '' : ' You have no light: you need 8 or more to hit, even with Excalibur Junior.')); } },
  k80(c, st, H){ H.say(c, 'The second map shows two secret doors in 80, and more of Level I.'); },
  tenth(c, st, H){ const t = Math.floor(H.num(c.lp) / 10); return [lp(-t, 'the laburnum smoke')]; },
  door(c, st, H){ c.sf.door = st.d; },
  wm(c, st, H){ if(c.sf['tal' + st.lv]) return [note('The Talisman keeps the Wandering Monsters away.')]; return [roll(`A Wandering Monster roll (Level ${['', 'I', 'II', 'III'][st.lv]})`, 2, [[2, 12, [fn('wmRes', {lv:st.lv})]]])]; },
  wmRes(c, st, H){ return wmFight(st.lv, c.g.lastRoll); },
  spikePoison(c, st, H){ if(c.sf.pip){ delete c.sf.pip; H.say(c, 'Your P.I.P. spell makes you immune to the spike poison.'); return; } c.sf.poison5 = 1; H.say(c, 'You are poisoned: 5 LIFE POINTS for every 40 feet you travel or new section you enter, until cured.'); },
  cross105(c, st, H){ const from = c.sf.door === '105s' ? '105s' : '105w', other = from === '105w' ? '105s' : '105w';
    return [note('An empty room with two archways: one Wandering Monster roll to cross it.'), fn('wm', {lv:1}), OUT(other)]; },
  walk(c, st, H){ const from = (st.d || []).filter(d => lvOf(d)), o = [];
    if(!from.length) return [note('You are not in a corridor.')];
    const l = lvOf(from[0]), W = WALK[l], every = W.every, best = {};
    for(const a of from) for(const b of Object.keys(W.doors)) if(b !== a && W.doors[b] === W.doors[a]){
      if(b === '129n' && !c.sf.mazeSolved) continue;
      const n = sqOf(l, a, b); if(n == null) continue; if(!best[b] || n < best[b].n) best[b] = {n, a}; }
    const tal = !!c.sf['tal' + l];
    for(const b of Object.keys(best).sort((x, y) => best[x].n - best[y].n)){ const {n, a} = best[b], k = tal ? 0 : Math.floor(n / every), tgt = DOORLBL[b] || ('Section ' + DOORTO[b]);
      o.push([`To ${tgt}: ${n} squares${from.length > 1 ? ` from ${DOORLBL[a] || 'the door of ' + DOORTO[a]}` : ''}, ${k ? k + ' Wandering Monster ' + (k === 1 ? 'roll' : 'rolls') : 'no Wandering Monster roll'}`, [fn('walkGo', {a, b, n, l})]]); }
    if(H.has(c, 'Talisman of Wandering Monster Protection') && H.num(c.tal) > 0 && !tal) o.push([`Invoke the Talisman: no Wandering Monsters on this level (${c.tal} ${c.tal === 1 ? 'charge' : 'charges'} left)`, [fn('talisman', {l}), fn('walk', {d:st.d})]]);
    if(!o.length) return [note('No other door opens on this corridor.')];
    return [ch(`In the corridor (Level ${['', 'I', 'II', 'III'][l]}): a Wandering Monster roll for every ${every * 10} feet. Where to?`, ...o)]; },
  talisman(c, st, H){ c.tal = H.num(c.tal) - 1; if(H.test(c, 'rul:rTal=b')) c.sf.talWalk = 1; else c.sf['tal' + st.l] = 1; H.say(c, `The Talisman\u2019s rays go out (${c.tal} left).`); },
  walkGo(c, st, H){ const out = [], k = c.sf['tal' + st.l] || c.sf.talWalk ? 0 : Math.floor(st.n / WALK[st.l].every); delete c.sf.talWalk;
    if(c.sf.poison1) out.push(lp(-st.n, `the poison: ${st.n * 10} feet`));
    if(c.sf.poison5 && Math.floor(st.n / 4)) out.push(lp(-5 * Math.floor(st.n / 4), `the spike poison: ${st.n * 10} feet`));
    for(let i = 0; i < k; i++) out.push(fn('wm', {lv:st.l}));
    out.push(fn('arrive', {d:st.b})); return out; },
  arrive(c, st, H){ c.sf.door = st.d; c.sf.lv = lvOf(st.d); return [to(DOORTO[st.d])]; },
  walkBack(c, st, H){ const d = c.sf.door && DOORTO[c.sf.door] === c.g.sec ? [c.sf.door] : ROOMDOORS[c.g.sec] || (c.sf.door ? [c.sf.door] : []); return [fn('walk', {d})]; },
  pit95(c, st, H){ return [ch('In the pit, among the bones.', ['Climb out without a rope: 11 or 12', [roll('Climb out', 2, [[2, 10, [roll('You fall: two dice of damage', 2, [], {hurt:true, why:'the fall', luck:false}), fn('pit95')]], [11, 12, [note('You are out: through the door to 110.'), to(110)]]])]],
    ['Use your rope: 2 to 10', [roll('Climb the rope', 2, [[2, 10, [note('You are out: through the door to 110.'), to(110)]], [11, 12, [roll('You fall: two dice of damage', 2, [], {hurt:true, why:'the fall', luck:false}), fn('pit95')]]])], 'has:Rope (15 m coil)'])]; },
  ants(c, st, H){ if(c.sf.antsDone) return [fn('antsOut')]; return [roll('How many ants? Two dice times ten', 2, [], {k:'antsN', luck:false}), fn('antsGo')]; },
  antsGo(c, st, H){ c.sf.ants = H.num(c.sf.antsN) * 10; H.say(c, `${c.sf.ants} ants attack you.`); return [fn('antsTurn')]; },
  antsTurn(c, st, H){ const n = H.num(c.sf.ants); if(n <= 0){ c.sf.antsDone = 1; H.addExp(c, 1, 'the ants'); delete c.sf.ants; return [fn('antsOut')]; }
    const o = [['Squash an ant: 8 or more', [roll(`Strike at an ant (${n} left)`, 2, [[2, 7, [note('You miss.'), fn('antsBite')]], [8, 12, [fn('antsKill', {k:1}), fn('antsBite')]]])]]];
    if(H.has(c, 'Artificial Aardvark')) o.push(['Wind up the Artificial Aardvark: 6 or more and it eats 20', [roll('Wind up the Aardvark', 2, [[2, 5, [note('It will not go.'), fn('antsBite')]], [6, 12, [fn('antsKill', {k:20}), fn('antsBite')]]])]]);
    return [ch(`${n} ants, each with one LIFE POINT.`, ...o)]; },
  antsKill(c, st, H){ c.sf.ants = Math.max(0, H.num(c.sf.ants) - st.k); H.say(c, st.k > 1 ? `The Aardvark eats ${st.k} ants (${c.sf.ants} left).` : `You squash an ant (${c.sf.ants} left).`); },
  antsBite(c, st, H){ const n = H.num(c.sf.ants); if(n <= 0) return [fn('antsTurn')]; return [roll(`The ants strike back: ${n} ants, each biting on 6 or more for 1`, 2, [[2, 12, [fn('antsHit')]]], {luck:false, many:n})]; },
  antsHit(c, st, H){ const n = H.num(c.sf.ants); let hits = 0; const D = [c.g.lastRoll]; for(let i = 1; i < n; i++){ const d = H.roll(2); D.push(H.sum(d)); } for(const v of D) if(v >= 6) hits++;
    H.say(c, `${hits} of ${n} ants bite you.`); return [lp(-hits, 'ant bites'), fn('antsTurn')]; },
  antsOut(c, st, H){ return [ch('The ants are dead. Room 90 has two doors.', ['The eastern door, into the corridor', [OUT('90')]], ['The other door, into 110', [fn('door', {d:'110i'}), to(110)]])]; },
  antidote(c, st, H){ c.anti = H.num(c.anti) + 6; H.say(c, 'A Poison Antidote, six swigs.'); if(c.sf.poison1 || c.sf.poison5){ c.anti--; delete c.sf.poison1; delete c.sf.poison5; H.say(c, 'You take a swig now: the poison is cured.'); } },
  lightSpell(c, st, H){ c.pp = c.pp || {}; if(!c.pp.light){ c.pp.light = 1; return [lp(-1, 'casting the Light Spell')]; } },
  pot1(c, st, H){ c.pot1 = H.num(c.pot1) + st.n; H.say(c, `${st.n === 1 ? 'A dose' : st.n + ' doses'} of healing potion (one die a dose).`); },
  twisted(c, st, H){ const L_ = Math.max(1, Math.floor(H.num(c.lp) / 2)), W = c.inv.includes('Excalibur Junior');
    return [fight([{n:'the twisted you', lp:L_, hit:W ? 4 : 6, dmg:W ? 5 : 0, arm:(c.inv.includes('Dragonskin jacket') ? 4 : 0), id:'twisted'}], {bribe:4, fr:false, note:'It is you in every respect, with a twisted Excalibur Junior.', win:[fn('double'), ch('Three doors.', ['South, to 123', 123], ['West, to 77', 77], ['The northernmost door to the west, into the corridor', [OUT('92')]])]})]; },
  double(c, st, H){ c.gold = 2 * H.num(c.gold); c.gems = 2 * H.num(c.gems); c.pot = 2 * H.num(c.pot); c.pot1 = 2 * H.num(c.pot1); c.anti = 2 * H.num(c.anti); c.ff = 2 * H.num(c.ff); c.fb = 2 * H.num(c.fb);
    H.say(c, 'Your distorted replica carried what you carry: your gold, gems, potions and magic fire are doubled.'); },
  carrot(c, st, H){ c.sf.carrot = 1; H.say(c, 'P.A.L.S. works: the Vampire Carrot gives back what it drained and stays with you as a bodyguard in the Kingdom.'); return [to(123)]; },
  maze(c, st, H){ const r = st.r, o = (MAZE[r] || []).map(([d, t]) => t === 'E' ? [`${d}`, [OUT('129e')]] : [`The door ${d.toLowerCase()}, to ${t}`, [to(t)]]);
    if(r === '129' && c.sf.mazeSolved) o.push(['Straight through to the northern door (you have solved the maze)', [OUT('129n')]]);
    return [ch(r === '129' ? 'Despite what the map shows, a 10-foot room with three doors.' : `Another 10-foot chamber (${r}).`, ...o)]; },
  k144(c, st, H){ const out = [];
    if(H.has(c, 'Food rations')) out.push(note('You nosh some of your rations.')); else { c.perm = H.num(c.perm) - 1; if(H.num(c.lp) > H.cap(c)) c.lp = H.cap(c); out.push(note('No rations: you lose a PERMANENT LIFE POINT to brain fag.')); }
    c.sf.mazeSolved = 1; if(!c.sf.got_tal){ c.sf.got_tal = 1; c.inv.push('Talisman of Wandering Monster Protection'); c.tal = 2; out.push(note('A Talisman of Wandering Monster Protection, with two charges.')); }
    H.addExp(c, 1, 'the maze'); out.push(note('You are in the northern corridor, outside the northern door of 129.'), OUT('129n')); return out; },
  thru129(c, st, H){ return [note('Through 129 by the way you know.'), OUT('129e')]; },
  zapper(c, st, H){ if(c.sf.zapped) return [note('You keep away from this chamber now.'), OUT('140')];
    return [ch('The Magic Zapper: 6 LIFE POINTS. Kill it with a single blow, or leave and pay double for all your magic.', ['Strike once', [roll('Your one blow', 2, [[2, 12, [fn('zapBlow')]]])]], ['Leave its lair', [fn('zapLeave')]])]; },
  zapBlow(c, st, H){ const v = c.g.lastRoll, ej = H.has(c, 'Excalibur Junior'), need = ej ? (lit(c) ? 4 : 8) : (lit(c) ? 6 : 8), dm = v >= need ? v - need + (ej ? 5 : 0) + (H.has(c, 'magic coin') ? 5 : 0) - (H.has(c, 'cursed emerald') ? 4 : 0) : 0;
    c.sf.zapped = 1; if(dm >= 6){ H.say(c, `You roll ${v}: ${dm} damage, and the Magic Zapper is dead.`); H.addExp(c, 1, 'the Zapper'); }
    else { H.say(c, `You roll ${v}: ${dm ? dm + ' damage is not enough' : 'a miss'}. The Zapper absorbs all your magic.`); for(const k of Object.keys(c.spl || {})) c.spl[k] = 0; c.ff = 0; c.fb = 0; }
    return [OUT('140')]; },
  zapLeave(c, st, H){ c.sf.zapped = 1; c.pp = c.pp || {}; c.pp.zap2 = 1; H.say(c, 'From now on all your magic costs double LIFE POINTS.'); return [OUT('140')]; },
  pit96(c, st, H){ const out = [lp(-Math.floor(H.num(c.lp) / 2), 'the fall into the pit')];
    const o = [];
    if(H.has(c, 'Climbing spikes') && H.has(c, 'Rope (15 m coil)') && H.has(c, 'Carpentry hammer')) o.push(['Climb out with spikes, rope and hammer', [fn('out96')]]);
    o.push(['Throw P.I.L.: levitate out, and lose half your remaining LIFE POINTS on the ceiling', [cast('pil', 'Throw P.I.L.', [fn('pilBang'), fn('out96')], [fn('pit96b')], [fn('pit96b')], 'You cannot throw it')], 'spl:pil']);
    o.push(['You cannot get out', [die('You will not get out of this pit.')]]);
    out.push(ch('The whole room is one big pit.', ...o)); return out; },
  pit96b(c, st, H){ const o = []; if(H.test(c, 'spl:pil')) o.push(['Throw P.I.L. again', [cast('pil', 'Throw P.I.L.', [fn('pilBang'), fn('out96')], [fn('pit96b')], [fn('pit96b')], 'You cannot throw it')]]); o.push(['You cannot get out', [die('You will not get out of this pit.')]]); return [ch('Still in the pit.', ...o)]; },
  pilBang(c, st, H){ return [lp(-Math.floor(H.num(c.lp) / 2), 'banging your head on the ceiling: concussion')]; },
  out96(c, st, H){ return [ch('Out of the pit.', ['The western door', [OUT('96w')]], ['The eastern door', [OUT('96e')]])]; },
  gollHits(c, st, H){ c.sf.gollN = 0; if(H.test(c, 'killed:goll1') && H.test(c, 'killed:goll2')) return [note('The Golls are dead already; you switch off the machine.'), to(137)]; return [fn('gollHit')]; },
  gollHit(c, st, H){ const i = H.num(c.sf.gollN); if(i >= 2) return [to(137)]; c.sf.gollN = i + 1;
    return [roll(`Goll ${i + 1}\u2019s free hit: 6 or more`, 2, [[2, 5, [note('It misses.'), fn('gollHit')]], [6, 12, [fn('gollDmg'), fn('gollHit')]]], {luck:false})]; },
  gollDmg(c, st, H){ const arm = (H.has(c, 'Dragonskin jacket') ? 4 : 0) + Math.max(0, ...Object.keys(window.BOOKS.gq3.armour).filter(k => H.has(c, k)).map(k => window.BOOKS.gq3.armour[k])); const d = Math.max(0, c.g.lastRoll - 6 + 1 - arm); return [lp(-d, 'a Goll\u2019s dagger')]; },
  wizard(c, st, H){ const back = c.g.prev === '102' ? 102 : 87, mi = c.inv.filter(x => MAGIC.includes(x));
    const fightW = fight([{n:'the Invisible Wizard', lp:40, dmg:2, id:'wizard'}], {fr:false, note:'He throws the spells of Pip\u2019s First Spell Book; his Lightning Bolts do only +2.', win:142});
    const o = mi.map(x => [`Bribe him with ${x}`, [fn('wizBribe', {x, back})]]); o.push(['Fight him', [fightW]]);
    return [ch('An invisible wizard, and a fireball past your ear. He takes only a magical item as a bribe.', ...o)]; },
  wizBribe(c, st, H){ const i = c.inv.indexOf(st.x); if(i >= 0) c.inv.splice(i, 1); H.say(c, `You offer ${st.x}.`);
    return [roll('The bribe: 8 or more and he accepts', 2, [[2, 7, [note('Refused, and your item is gone.'), fn('wizard')]], [8, 12, [note('He accepts and fades away.'), ch('Out of 113.', ['The southern door to 102', 102], ['The southern door to 87', 87])]]])]; },
  minches(c, st, H){ const prev = String(c.g.prev || '87'), from = DOORS102[prev === '142' ? '113' : prev] || 'w', o = [];
    // 142 is the vast room of 113 after the Invisible Wizard falls, so from there you come in by 113's door
    for(const [s_, d] of Object.entries(DOORS102)){ if(s_ === prev || d === from) continue; const n = SQ102[from + '|' + d];
      o.push([`Cross to the door to ${s_}: ${n} squares${H.has(c, 'Minch charm') ? ' (your Minch charm keeps them away)' : ', a die roll for each'}`, H.has(c, 'Minch charm') ? [to(s_)] : [fn('minchRun', {k:n, to:s_})]]); }
    o.push([`Back to ${prev}, slamming the door`, [to(prev)]]);
    return [ch('Several thousand friendly Minches, moving towards you.', ...o)]; },
  minchRun(c, st, H){ if(st.k <= 0) return [to(st.to)]; return [roll(`A square of Minches (${st.k} to go): 1 to 4 and you are through it`, 1, [[1, 4, [fn('minchRun', {k:st.k - 1, to:st.to})]], [5, 6, [die('The Minches snuggle you to death.')]]])]; },
  botas(c, st, H){ if(c.sf.botasDead) return [ch('The Bota-Botas are dead.', ['The door to 102', 102])]; c.sf.bota = 5; c.sf.botaM = 0; return [fn('botaTurn')]; },
  botaTurn(c, st, H){ const n = H.num(c.sf.bota), m = H.num(c.sf.botaM);
    if(n <= 0){ c.sf.botasDead = 1; H.addExp(c, 1, 'the Bota-Botas'); return [to(146)]; }
    if(m >= 6) return [die('A Bota-Bota has moved six squares: BOTA-BOTA!')];
    const need = (H.has(c, 'Excalibur Junior') ? 4 : 6), need2 = lit(c) ? need : Math.max(need, 8), o = [['Strike at a Bota-Bota', [roll(`Strike: ${need2} or more hits (${n} left; they have moved ${m} of 6)`, 2, [[2, need2 - 1, [note('A miss.'), fn('botaMove')]], [need2, 12, [fn('botaHit')]]])]]];
    if(H.test(c, 'spl:plop')) o.push(['Throw P.L.O.P. on the lock: 6 or more', [cast('plop', 'Pick the lock with P.L.O.P.', [note('The lock clicks open.'), to(102)], [fn('botaMove')], [fn('botaMove')], 'You cannot')]]);
    return [ch(`Five Bota-Botas in the southernmost squares: ${n} left, ${m} of 6 moves made.`, ...o)]; },
  botaHit(c, st, H){ const v = c.g.lastRoll, ej = H.has(c, 'Excalibur Junior'), need = lit(c) ? (ej ? 4 : 6) : 8, dm = v - need + (ej ? 5 : 0) + (H.has(c, 'magic coin') ? 5 : 0) - (H.has(c, 'cursed emerald') ? 4 : 0) + (v - need < 0 ? 0 : 0);
    if(dm >= 5){ c.sf.bota = H.num(c.sf.bota) - 1; H.say(c, `You roll ${v}: ${dm} damage kills a Bota-Bota (${c.sf.bota} left).`); } else H.say(c, `You roll ${v}: ${dm} damage is not enough to kill it.`);
    if(H.num(c.sf.bota) <= 0) return [fn('botaTurn')]; return [fn('botaMove')]; },
  botaMove(c, st, H){ c.sf.botaM = H.num(c.sf.botaM) + 1; H.say(c, `The Bota-Botas move one square north (${c.sf.botaM} of 6).`); return [fn('botaTurn')]; },
  seeds(c, st, H){ c.seeds = H.num(c.seeds) + H.num(c.sf.seeds); H.say(c, `${c.sf.seeds} Spif seeds: each restores your LIFE POINTS to their maximum; eat six and gain a PERMANENT LIFE POINT.`); },
  pitDie(c, st, H){ return [note('A one-way door behind you, and a pit.'), roll(`${st.n === 1 ? 'One die' : 'Two dice'} of LIFE POINTS lost climbing out`, st.n, [], {hurt:true, why:'the pit', luck:false}),
    ch('Out of the pit.', ['The door ahead', st.to], ['The one-way door north, back to 81', 81])]; },
  tele(c, st, H){ if(H.has(c, 'teleport amulet') && H.num(c.amB) > 0 && c.sf.door && DOORTO[c.sf.door] === c.g.sec)
      return [ch(st.why, ['Use the amulet to stop the teleport, and leave by the door you came in (' + c.amB + ' left)', [{t:'count', k:'amB', n:-1}, BACK]], ['Let it take you', [to(st.to)]])];
    return [note(st.why), to(st.to)]; },
  east173(c, st, H){ return [to(H.test(c, 'rul:r173=b') ? 173 : 176)]; },
  lamp(c, st, H){ c.lamp = 6; },
  urnDjinns(c, st, H){ const n = Math.max(1, H.num(c.sf.urns)), foes = []; for(let i = 1; i <= n; i++) foes.push({n:`Djinn ${i}`, lp:30, hit:5, dmg:2, id:'udj' + i, djinn:true});
    return [fight(foes, {bribe:3, bribeEach:true, fr:false, note:`${n} Djinns from the urns you opened.`, win:[flag('djinns'), OUT('162')]})]; },
  vampires(c, st, H){ if(c.sf.vampsDone) return [ch('The coffins are closed.', ['North, into the corridor', [OUT('156')]], ['South, into 151', 151])];
    return [roll('How many coffins are opening?', 2, [], {k:'vampN', luck:false}), fn('vampLP', {i:0})]; },
  vampLP(c, st, H){ const n = H.num(c.sf.vampN); c.sf.vlp = c.sf.vlp || []; if(st.i > 0) c.sf.vlp.push(c.g.lastRoll * 2);
    if(st.i >= n) return [fn('vampFight')];
    return [roll(`Vampire ${st.i + 1} of ${n}: two dice times two DEATH POINTS`, 2, [[2, 12, [fn('vampLP', {i:st.i + 1})]]], {luck:false})]; },
  vampFight(c, st, H){ const L_ = c.sf.vlp || [], n = L_.length; delete c.sf.vlp;
    return [fight(L_.map((v, i) => ({n:`Vampire ${i + 1}`, lp:v, hit:5, flat:5, koAt:0})), {fr:false, note:'Each fangs you on 5 or more and sucks 5 LIFE POINTS, whatever the dice.', win:[flag('vampsDone'), gem(500 * n, `${n} ${n === 1 ? 'ruby' : 'rubies'}, one in each open coffin,`), ch('The doors open again.', ['North, into the corridor', [OUT('156')]], ['South, into 151', 151])]})]; },
  wand(c, st, H){ c.fb = H.num(c.fb) + H.num(c.sf.wand); H.say(c, `The wand holds ${c.sf.wand} Fireballs (you have ${c.fb}).`); },
  amuletGo(c, st, H){ const M = ((c.maps || {})[c.g.book] || {n:{}}).n, seen = Object.keys(M).filter(x => /^\d+$/.test(x) && x !== c.g.sec && x !== '14').sort((a, b) => a - b);
    if(H.num(c.amT) < 1 || !seen.length) return [note('The amulet has no teleports left.')];
    return [ch(`Teleport with the amulet (${c.amT} left) to a section you have visited:`, ...seen.map(x => [`Section ${x}`, [{t:'count', k:'amT', n:-1}, fn('amArrive', {x})]]), ['Not now', st.back ? [to(c.g.sec)] : []])]; },
  amArrive(c, st, H){ delete c.sf.door; return [to(st.x)]; },
  final(c, st, H){ const foes = [];
    if(!c.sf.dwarves) for(let i = 1; i <= 7; i++) if(!c.sf['fb_dw' + i]) foes.push({n:`Military Dwarf ${i}`, lp:20, hit:5, dmg:3, k:'dw' + i});
    if(!c.sf.djinns) for(let i = 1; i <= 7; i++) if(!c.sf['fb_dj' + i]) foes.push({n:`Djinn ${i}`, lp:30, hit:5, dmg:2, djinn:true, k:'dj' + i});
    const o = [];
    const canB = H.num(c.gems) >= 1000 && H.num(c.gold) >= 500;
    const dw = foes.find(x => /Dwarf/.test(x.n)), dj = foes.find(x => /Djinn/.test(x.n));
    if(dw) o.push([`Bribe ${dw.n}: two precious stones and 500 Gold Pieces`, [fn('finBribe', {k:dw.k})], canB ? undefined : 'f:never']);
    if(dj) o.push([`Bribe ${dj.n}: two precious stones and 500 Gold Pieces`, [fn('finBribe', {k:dj.k})], canB ? undefined : 'f:never']);
    for(let i = 1; i <= 7; i++) foes.push({n:`Slime Monster ${i}`, lp:10, hit:6, slime:true});
    foes.push({n:'the Black Knight', lp:80, hit:4, dmg:4, bkArm:[12, 6, 4], id:'blackknight'});
    o.push(['Fight', [fight(foes.map(x => { const y = Object.assign({}, x); delete y.k; return y; }), {fr:false, final:true, note:`${!c.sf.dwarves || !c.sf.djinns ? 'You have not dealt with ' + (!c.sf.dwarves && !c.sf.djinns ? 'the Dwarves and the Djinns' : !c.sf.dwarves ? 'the Dwarves' : 'the Djinns') + ', so they attack too. ' : ''}The Slime Monsters poison you on their first hit: then you lose 2 LIFE POINTS every time you hit, until cured. The Black Knight\u2019s magic armor stops 12, then 6, then 4 every time.${H.has(c, 'Tinglering') ? ' Your Tinglering halves the Djinns\u2019 damage.' : ''}`, win:201})]]);
    return [ch('The Black Knight of Avalon and his monsters.', ...o)]; },
  finBribe(c, st, H){ c.gems = H.num(c.gems) - 1000; c.gold = H.num(c.gold) - 500; H.say(c, 'You offer two precious stones and 500 Gold Pieces.');
    return [roll('The bribe: 8 or more', 2, [[2, 7, [note('Refused, and the bribe is lost.'), fn('final')]], [8, 12, [fn('finTook', {k:st.k}), fn('final')]]])]; },
  finTook(c, st, H){ c.sf['fb_' + st.k] = 1; H.say(c, 'Accepted: it stands aside.'); },
  dead14(c, st, H){ const inK = !!c.sf.kingdom; c.g.noRes = false;
    return [ch('Welcome to the dreaded 14. You roll your LIFE POINTS again; monsters you killed stay dead.', inK ? ['Roll new LIFE POINTS and go direct to 65', [fn('restart', {to:'65'})]] : null,
      [inK ? 'Roll new LIFE POINTS and explore an earlier section you have not entered: start again where Merlin\u2019s spell drops you (3)' : 'Roll new LIFE POINTS and start out again where Merlin\u2019s spell drops you (3)', [fn('restart', {to:'3'})]])]; },
  restart(c, st, H){ const keepAll = H.test(c, 'rul:rDeath=b'); H.rollLP(c);
    const keep = {}; for(const k of ['rul', 'kingdom', 'mazeSolved', 'carried', 'djinnSlave', 'dwarves', 'djinns', 'botasDead', 'vampsDone', 'antsDone', 'zapped', 'saw65', 'carrot', 'djinnCalls', 'resN']) if(c.sf[k] != null) keep[k] = c.sf[k];
    for(const k of Object.keys(c.sf)) if(/^got_/.test(k) && keepAll) keep[k] = c.sf[k];
    if(!keepAll){ c.gold = 0; c.gems = 0; }
    c.sf = keep; H.say(c, `New LIFE POINTS: ${c.lpS} (best of ${c.lpTries.join(', ')}).`); return [to(st.to)]; },
  /* the Dreamtime */
  dreamGo(c, st, H){ return [to('d' + c.g.lastRoll)]; },
  dreamBack(c, st, H){ if(!c.sf.sleptAt) return [to('65')]; const back = c.sf.sleptAt, q = c.sf.dreamQ; delete c.sf.sleptAt; delete c.sf.dreamQ; H.say(c, 'You wake.'); c.g.sec = back; c.g.q = q || []; return []; },
  coffin(c, st, H){ const n = H.num(st.n); if(n > 5) return [die('Your air runs out.')]; return [roll(`Attract their attention: a 6 (try ${n} of 5)`, 1, [[1, 5, [fn('coffin', {n:n + 1})]], [6, 6, [note('They hear you!'), fn('dreamBack')]]])]; },
  bonds(c, st, H){ const b = H.num(c.sf.bonds), e = H.num(c.sf.effort); if(e > b){ H.say(c, `Your effort ${e} beats the bonds\u2019 ${b}: you run.`); return [fn('dreamBack')]; } return [die(`The bonds\u2019 ${b} hold against your ${e}.`)]; },
  leg(c, st, H){ c.sf.legN = 3; H.say(c, 'Your real left leg will be numb for three sections: in a fight you miss every third strike.'); return [fn('dreamBack')]; }
};

/* ---------- combat details ---------- */
const hasC = (c, n) => (c.inv || []).includes(n);
const book = {id:'gq:3', sys:'gq', title:'The Gateway of Doom', series:'GrailQuest', start:'start', death:'14', S, fn:FN, teleAny:false, freeShop:true,
  startLine:'At the Crossroads of the Oak, on a misty Monday morning, Pip waits for Merlin.',
  kit0:{inv:[], ff:10, fb:2, pot:18, salve:5}, kit:{inv:[], ff:10, fb:2, pot:18, salve:5},
  newNote:'Merlin gives you your equipment in the story, and Excalibur Junior at 9.',
  carryFrom:'gq2', carryGold:true,
  carryItems:[['Excalibur Junior', 'Excalibur Junior'], ['Dragonskin jacket', 'Dragonskin jacket'], ['Tinglering', 'Tinglering'], ['Luckstone', 'Luckstone'], ['double-headed copper coin', 'double-headed copper coin'], ['globule wand', 'globule wand'], ['magic duck', 'magic duck'],
    ['Healing Spell scroll', 'Healing Spell scroll'], ['Teleportation Spell scroll', 'Teleportation Spell scroll'], ['Death Spell scroll', 'Death Spell scroll'], ['Hypnotism Spell scroll', 'Hypnotism Spell scroll'], ['Antidote Spell scroll', 'Antidote Spell scroll'],
    ['ebony wand', 'ebony wand'], ['the Orb of the Dragonmaster', 'the Orb of the Dragonmaster']],
  weapons:{'Battleaxe':4, 'Dagger':2, 'Flail':2, 'War Hammer':3, 'Lance':5, 'Mace':4, 'Sword':3},
  armour:{'Chainmail':3, 'Leather armor':2, 'Plate armor':4},
  spells:[
    {k:'panic', n:'P.A.N.I.C.', cost:3, fight:true, d:'takes 4 more off every blow against you'},
    {k:'pow', n:'P.O.W.', cost:3, fight:true, d:'your next blow does 10 more'},
    {k:'pill', n:'P.I.L.L.', cost:3, fight:true, d:'your foe misses three turns, laughing'},
    {k:'pad', n:'P.A.D.', cost:3, fight:true, d:'a dart for 10 damage'},
    {k:'pir', n:'Pi R Squared', cost:3, fight:true, d:'two strikes each turn for the rest of the fight'},
    {k:'pip', n:'P.I.P.', cost:3, out:true, d:'immune to the next poison'},
    {k:'pin', n:'P.I.N.', cost:3, d:'neutralizes a spell on an object'},
    {k:'ffs', n:'the Firefinger spell', cost:3, fight:true, out:true, once:true, d:'ten Lightning Bolts of 10'},
    {k:'fbs', n:'the Fireball spell', cost:3, fight:true, out:true, once:true, d:'two Fireballs of 75'},
    {k:'plop', n:'P.L.O.P.', cost:3, need:6, d:'picks one lock'},
    {k:'pid', n:'P.I.D.', cost:3, out:true, d:'shrinks you to six inches until the next section'},
    {k:'pals', n:'P.A.L.S.', cost:3, fight:true, veg:true, d:'an attacking vegetable turns friendly'},
    {k:'pil', n:'P.I.L.', cost:3, d:'levitation (indoors you bang your head)'},
    {k:'pops', n:'P.O.P.S.', cost:3, fight:true, ej:true, d:'doubles Excalibur Junior\u2019s next damage, halves the one after'}],
  shop:[['Merlin\u2019s Inventory', [['Axe', 0], ['Artificial Aardvark', 0], ['Backpack', 0], ['Blanket', 0], ['Bandages', 0], ['Bookworm', 0], ['Blue powder', 0, {note:'one use: thrown behind you, 6 or more and your pursuer breaks its neck'}],
    ['Carpentry hammer', 0], ['Cooking utensils', 0, {w:4}], ['Container of oil', 0], ['Climbing spikes', 0], ['Change of clothes', 0], ['Change of boots', 0], ['Clickstick', 0, {note:'talk to crickets'}], ['Dog collar', 0], ['Fish-hooks', 0],
    ['Food rations', 0, {w:4, note:'one LIFE POINT back each time you eat'}], ['Gold braid', 0], ['Harp', 0], ['Healing potion (1 dose)', 0, {k:'pot', n:1}], ['Hasp', 0], ['Joke Book', 0], ['Knife', 0], ['Leather thong-thing', 0], ['Lute', 0],
    ['Parchment (12 sheets)', 0], ['Powdered ink', 0], ['Quill pen', 0], ['Rope (15 m coil)', 0], ['Sack (per six)', 0], ['Saw', 0], ['Tent', 0, {w:5}], ['Tinderbox', 0], ['Waterbag', 0], ['Xylophone', 0]].map(x => [x[0], 0, Object.assign({one:true}, x[2] || {})])]],
  shopNote(c){ return `Free from a grateful gnome. Every item takes one off your SPEED (some more): SPEED now ${speed(c)} of ${num(c.spd0)}${slow(c) ? ', below half: you will strike only every other turn' : ''}.`; },
  test(c, t){ let m;
    if((m = t.match(/^spl:(\w+)$/))) return ((c.spl || {})[m[1]] || 0) > 0; },
  needAdj(c, st, base){ if((st.you || {}).hit) return base; if(F_(c).kingdom && !lit(c)) return Math.max(base, 8); return base; },
  spellBlocked(c){ return num(F_(c).noSpell) > 0; },
  spellCost(c, z){ return z.cost * ((c.pp || {}).zap2 ? 2 : 1); },
  onEnter(c, id, H){ const s = F_(c), out = []; if(id === '14') return out;
    if(num(s.noSpell) > 0){ s.noSpell--; if(!s.noSpell) out.push(note('Your magic has come back.')); }
    if(num(s.legN) > 0){ s.legN--; if(!s.legN) out.push(note('Your leg is no longer numb.')); }
    if(s.poison5) out.push(lp(-5, 'the spike poison'));
    return out; },
  onSleep(c){ delete F_(c).noSpell; },
  fightStart(c, st, f, H){ const s = F_(c); if(s.lampOn && num(c.lamp) > 0){ c.lamp--; delete s.lampOn; f.armX = 3; f.lampLit = true; H.say(c, `You light the brass lamp: its smoke takes 3 off every damage against you (${c.lamp} uses left).`); }
    for(const x of f.list) if(x.veg == null && /Tubarino/.test(x.n)) x.veg = true; },
  roundAdj(c, st, f, q, H){ const s = F_(c), nr = num(f.rnd) + 1;
    for(const x of f.list){ if(st.hug && x.id === 'bear') x.dmg = nr % 3 === 0 ? 4 : 2; if(x.hitAfter && nr > 1) x.hit = x.hitAfter; }
    if(f.list.some(x => x.twice)){ for(let i = q.length - 1; i >= 0; i--) if(/^foe:/.test(q[i]) && f.list[+q[i].split(':')[1]].twice) q.splice(i, 0, q[i]); }
    const drop = () => { const i = q.indexOf('you'); if(i >= 0){ q.splice(i, 1); return true; } return false; };
    if(slow(c) && nr % 2 === 0 && drop()) H.say(c, 'Below half SPEED: you cannot strike this round.');
    if(num(f.para) > 0){ f.para--; if(drop()) H.say(c, 'You are paralyzed by the Medusa.'); }
    while(num(f.skip) > 0 && q.includes('you')){ f.skip--; drop(); H.say(c, 'The paralysing stiletto: you miss a strike.'); }
    if(st.miss3 || num(s.legN) > 0){ f.myN = num(f.myN) + q.filter(t => t === 'you').length; if(f.myN >= 3){ f.myN -= 3; if(drop()) H.say(c, st.miss3 ? 'You miss every third strike.' : 'Your numb leg: you miss every third strike.'); } }
    if(f.tank) for(let i = 0; i < q.length; i++) if(q[i] === 'you') q[i] = 'ally:tank';
    if(s.carrot && s.kingdom && !st.dark){ const i = q.lastIndexOf(f.tank ? 'ally:tank' : 'you'); q.splice(i >= 0 ? i + 1 : 0, 0, 'ally:carrot'); } },
  myDmg(c, st, x, dm, raw, H){ const f = c.g.fight, notes = []; let d = dm;
    if(st.rowYou) f.row = 0;
    if(st.ejDmg && (c.inv || []).includes('Excalibur Junior')){ d = Math.max(0, d + st.ejDmg); }
    if(x.bkArm){ const a = x.bkArm[Math.min(num(x.bkHit), 2)]; x.bkHit = num(x.bkHit) + 1; d = Math.max(0, d - a); notes.push(`His magic armor stops ${a}.`); }
    if(hasC(c, 'magic coin')){ d += 5; notes.push('The magic coin adds 5.'); }
    if(f.polish){ d += 2; }
    if(f.weed && x.veg){ d *= 2; f.weed = 0; notes.push('The weed-killer doubles it.'); }
    if(f.pops === 1 && (c.inv || []).includes('Excalibur Junior')){ d *= 2; f.pops = 2; notes.push('P.O.P.S. doubles it.'); } else if(f.pops === 2){ d = Math.floor(d / 2); f.pops = 0; notes.push('P.O.P.S. halves it.'); }
    if(hasC(c, 'cursed emerald')){ d = Math.max(0, d - 4); notes.push('The cursed emerald takes 4 off.'); }
    if(f.slimeP){ H.chgLP(c, -2, {why:'the Slime poison'}); }
    if(x.lp - d <= 0 && (x.id === 'mmum' || x.id === 'mdad')) f.babyFb = true;
    return {dm:d, note:notes.join(' ')}; },
  spellExtra(c, x, H){ return hasC(c, 'magic coin') ? 5 : 0; },
  foeHit(c, st, x, tot, H){ const f = c.g.fight;
    if(x.baby && f.babyFb && !f.babyDone){ f.babyDone = true; const dm = Math.max(0, 75 - (f.armX || 0)); H.chgLP(c, -dm, {why:'Little Baby\u2019s Fireball'}); return `Little Baby hurls his Fireball, and it hits you for ${dm}.`; }
    if(x.medusa && tot === 12){ f.para = 4; }
    if(st.stiletto) f.skip = num(f.skip) + 1;
    if(hasC(c, 'collapsible shield')){ f.shN = num(f.shN) + 1; if(f.shN % 3 === 0) return 'a hit, but your collapsible shield stops it.'; }
    return null; },
  foeDmg(c, st, x, dm, H){ const f = c.g.fight;
    if(x.kill3 && num(x.hits) >= 2){ H.say(c, `${x.n}: a third hit, and its poison kills you.`); return 9999; }
    if(x.slime && !f.slimeP){ f.slimeP = true; H.say(c, 'The Slime poisons you: now you lose 2 LIFE POINTS every time you hit, until cured.'); }
    if(x.djinn && st.final && hasC(c, 'Tinglering')) return Math.floor(dm / 2);
    return dm; },
  fightActs(c, st, f, H){ const s = F_(c), o = []; if(/^d/.test(c.g.sec)) return o;
    if(hasC(c, 'the Djinn of the Tinglering') && hasC(c, 'Tinglering') && num(s.djinnCalls) < 3 && !f.tank && !st.dark && !/^d/.test(c.g.sec)) o.push([`Rub the Tinglering: the Djinn fights for you (${3 - num(s.djinnCalls)} of 3 left)`, 'djinn']);
    if(s.gnurl && !f.tank && !/^d/.test(c.g.sec)) o.push(['Call the Gnurlbash Monster to fight this monster for you', 'gnurl']);
    if(num(c.polish) > 0 && !f.polish && hasC(c, 'Excalibur Junior')) o.push([`Spit\u2019n\u2019Polish on Excalibur Junior: +2 this fight (${c.polish} left)`, 'polish']);
    if(num(c.weed) > 0 && !f.weed && f.list.some(x => x.veg && x.lp > 0)) o.push([`Rub weed-killer on your sword: double damage at your first hit on a vegetable (${c.weed} left)`, 'weed']);
    if(f.slimeP && (num(c.anti) > 0 || hasC(c, 'powdered shark teeth'))) o.push(['Cure the Slime poison (it takes your turn)', 'cure']);
    return o; },
  FA:{
    djinn(c, st, f, H){ F_(c).djinnCalls = num(F_(c).djinnCalls) + 1; f.tank = {n:'the Djinn', lp:100, hit:5, dmg:3, gone:'he stops fighting until you call him again'}; f.queue = f.queue.map(t => t === 'you' ? 'ally:tank' : t); f.last = 'You rub the Tinglering, and the Djinn appears to fight for you.'; H.say(c, f.last); },
    gnurl(c, st, f, H){ delete F_(c).gnurl; f.tank = {n:'the Gnurlbash Monster', lp:30, hit:6, dmg:2, gone:'disappears'}; f.queue = f.queue.map(t => t === 'you' ? 'ally:tank' : t); f.last = 'The Gnurlbash Monster fights this one for you.'; H.say(c, f.last); },
    polish(c, st, f, H){ c.polish--; f.polish = 1; f.last = 'Excalibur Junior gleams: +2 damage this fight.'; H.say(c, f.last); },
    weed(c, st, f, H){ c.weed--; f.weed = 1; f.last = 'Weed-killer on the blade.'; H.say(c, f.last); },
    cure(c, st, f, H){ if(num(c.anti) > 0) c.anti--; else { const i = c.inv.indexOf('powdered shark teeth'); if(i >= 0) c.inv.splice(i, 1); } f.slimeP = false; f.last = 'You cure the Slime poison.'; return 'turn'; }},
  allyOf(c, f, t){ if(t === 'ally:tank') return f.tank; if(t === 'ally:carrot') return {n:'the Vampire Carrot', hit:6}; return null; },
  allyStrike(c, st, f, t, x, H){ const d = H.roll(2), v = H.sum(d); H.rec(t === 'ally:carrot' ? 'The Vampire Carrot' : f.tank.n, d, 6, 0, '');
    if(t === 'ally:carrot'){ if(v >= 6){ f.carRow = num(f.carRow) + 1; const dm = v - 6; if(f.carRow >= 3){ x.lp = 0; f.last = `The Vampire Carrot rolls ${v}: a third bite in a row, and ${x.n} is dead.`; f.carRow = 0; } else { x.lp = Math.max(0, x.lp - dm); f.last = `The Vampire Carrot rolls ${v}: it bites ${x.n} for ${dm} (${x.lp} left).`; } } else { f.carRow = 0; f.last = `The Vampire Carrot rolls ${v}: a miss.`; } return; }
    const T = f.tank; if(v < T.hit){ f.last = `${T.n} rolls ${v}: a miss.`; return; } const dm = Math.max(0, v - T.hit + T.dmg - num(x.arm)); x.lp = Math.max(0, x.lp - dm); f.last = `${T.n} rolls ${v}: ${x.n} loses ${dm} (${x.lp} left).`; },
  tankGone(c, f, H){ f.tank = null; f.queue = f.queue.map(t => t === 'ally:tank' ? 'you' : t); },
  canRes(c, H){ return hasC(c, 'Resurrection Spell') && num(F_(c).resN) < 3; },
  resRoll(c, H){ const d = H.roll(2), v = H.sum(d); H.rec('Resurrection', d, 6, 0, '10 or more'); F_(c).resN = num(F_(c).resN) + 1; H.say(c, `The Resurrection Spell: you roll ${v}.`);
    if(v >= 10){ c.lp = H.cap(c); F_(c).noSpell = 3; H.say(c, 'You rise again with all your LIFE POINTS. No other spells for three sections, or until you Sleep.'); return true; } return false; },
  onDeath(c, why, H){ if(num(c.lp) > 0 || !this.canRes(c, H)) return null; const rest = c.g.q.slice(0);
    c.g.fight = null; c.g.q = [{t:'roll', q:'You are dead. Cast the Resurrection Spell: 10, 11 or 12', n:2, luck:false, tbl:[[2, 12, [{t:'fn', f:'resTry', rest}]]]}]; H.run(c); return true; },
  sheetRows(c, H){ const s = F_(c), r = [];
    if(num(c.spd0)) r.push(['SPEED', `${speed(c)} of ${c.spd0}${slow(c) ? ': below half, you strike only every other turn' : ''}`]);
    if(num(c.gems)) r.push(['Gems', `worth ${c.gems} Gold Pieces${c.gems % 500 === 0 ? ` (${c.gems / 500} ${c.gems === 500 ? 'ruby' : 'rubies'})` : ''}`]);
    if(num(c.pot1)) r.push(['Healing potion (one die)', `${c.pot1} doses`]);
    if(num(c.seeds)) r.push(['Spif seeds', `${c.seeds}${num(s.seedsEaten) ? `; ${s.seedsEaten} eaten` : ''}`]);
    if(num(c.anti)) r.push(['Poison Antidote', `${c.anti} swigs`]);
    if(hasC(c, 'brass lamp')) r.push(['Brass lamp', `${num(c.lamp)} uses of oil${s.lampOn ? '; lit for the next encounter' : ''}`]);
    if(num(c.polish)) r.push(['Spit\u2019n\u2019Polish', `${c.polish} fights`]);
    if(num(c.weed)) r.push(['Weed-killer', `${c.weed} applications`]);
    if(hasC(c, 'teleport amulet')) r.push(['Teleport amulet', `${num(c.amT)} teleports, ${num(c.amB)} stops`]);
    if(hasC(c, 'Talisman of Wandering Monster Protection')) r.push(['Talisman', `${num(c.tal)} charges`]);
    if(hasC(c, 'the Djinn of the Tinglering')) r.push(['The Djinn', `${3 - num(s.djinnCalls)} of 3 calls left`]);
    if(s.poison1 || s.poison5) r.push(['Poisoned', s.poison1 ? '1 LIFE POINT for every 10 feet' : '5 LIFE POINTS for every 40 feet or new section']);
    if(s.kingdom) r.push(['Light', lit(c) ? ((c.pp || {}).light ? 'the Light Spell' : 'the Vicar\u2019s tar torch') : 'none: you need 8 to hit']);
    return r; },
  sheetActs(c, fi, H){ const s = F_(c), a = [];
    if(fi) return a;
    if(num(c.pot1) > 0 && num(c.lp) < H.cap(c)) a.push(['Drink a dose of healing potion (one die)', 'pot1']);
    if(num(c.seeds) > 0) a.push(['Swallow a Spif seed (LIFE POINTS to maximum)', 'seed']);
    if((s.poison1 || s.poison5) && num(c.anti) > 0) a.push(['Take a swig of the Poison Antidote', 'anti']);
    if((s.poison1 || s.poison5) && hasC(c, 'powdered shark teeth')) a.push(['Take the powdered shark teeth (cures poison)', 'teeth']);
    if(hasC(c, 'healing scroll') && num(c.lp) < H.cap(c)) a.push(['Read the healing scroll (two dice)', 'hscroll']);
    if(hasC(c, 'Food rations') && num(c.lp) < H.cap(c) && s.ateAt !== c.g.sec) a.push(['Eat from your rations (+1)', 'eat']);
    if(hasC(c, 'brass lamp') && num(c.lamp) > 0 && !s.lampOn) a.push(['Light the brass lamp before the next encounter', 'lamp']);
    if(hasC(c, 'teleport amulet') && num(c.amT) > 0) a.push([`Teleport with the amulet (${c.amT} left)`, 'amulet']);
    return a; },
  SA:{
    pot1(c, H){ const d = H.roll(1); H.rec('Healing potion', d, 6, 0, ''); c.pot1--; H.chgLP(c, H.sum(d), {why:'a dose of healing potion'}); },
    seed(c, H){ const s = F_(c); c.seeds--; s.seedsEaten = num(s.seedsEaten) + 1; H.chgLP(c, H.cap(c) - num(c.lp), {why:'a Spif seed'}); if(s.seedsEaten === 6){ c.perm = num(c.perm) + 1; c.lp = num(c.lp) + 1; H.say(c, 'Six Spif seeds: a PERMANENT LIFE POINT.'); } },
    anti(c, H){ c.anti--; delete F_(c).poison1; delete F_(c).poison5; H.say(c, 'The antidote cures the poison.'); },
    teeth(c, H){ c.inv.splice(c.inv.indexOf('powdered shark teeth'), 1); delete F_(c).poison1; delete F_(c).poison5; H.say(c, 'The powdered shark teeth cure the poison.'); },
    hscroll(c, H){ c.inv.splice(c.inv.indexOf('healing scroll'), 1); const d = H.roll(2); H.rec('Healing scroll', d, 6, 0, ''); H.chgLP(c, H.sum(d), {why:'the healing scroll'}); },
    eat(c, H){ F_(c).ateAt = c.g.sec; H.chgLP(c, 1, {why:'a ration'}); },
    lamp(c, H){ F_(c).lampOn = 1; H.say(c, 'The lamp is ready: it will burn through your next encounter.'); },
    amulet(c, H){ if(!c.g || c.g.fight || !c.g.q[0] || c.g.q[0].t !== 'choose') return; return [{t:'fn', f:'amuletGo'}]; }},
  rulings:[
    {k:'rKO', q:'When you fall to 5 LIFE POINTS or less in a fight, what happens?', why:'The Rules of Combat say an enemy is knocked out at 5; the Sections only say what happens if you are killed.', a:'You are knocked out: the fight is lost', b:'You fight on until you reach 0'},
    {k:'rFR', q:'How do you test for a Friendly Reaction?', why:'Section 21 says your three dice together must score less than the enemy\u2019s one die; the rule card says one die three times for you.', a:'Three tries: any one lower than his', b:'The three added together must be lower'},
    {k:'rFRexp', q:'Does a Friendly Reaction or a bribe earn the EXPERIENCE POINT of a fight won?', why:'You go on as if you had won the fight.', a:'No: no fight was fought', b:'Yes: as if you had won'},
    {k:'rDeath', q:'When you die and start again, what do you keep?', why:'Section 14 has you roll new LIFE POINTS and start out again; the rule card says treasure collected is lost unless you are told otherwise.', a:'Your equipment, but not your gold and gems', b:'Everything, gold and gems too'},
    {k:'rTorch', q:'Does the Vicar\u2019s tar torch (Section 6) light your way in the Ghastly Kingdom?', why:'Section 65 says you fight in the dark without torches, lamps or other light; the Vicar\u2019s torch is one, though it gives little light.', a:'Yes: it is a torch', b:'No: it is burned out by then'},
    {k:'rMis', q:'In the village (12, 27, 42), some choices print the wrong section: the church as 11 or 21, the store as 11, the wood as 41.', why:'Section 4 gives the church as 22, the store as 12 and the wood as 42; 11 is the glass lake and 21 is Merlin\u2019s rules.', a:'Go where the village map says', b:'As printed'},
    {k:'r173', q:'After the Ghouls\u2019 fight (166, 178, 188), where does the eastern door lead?', why:'Those sections print \u201cthe eastern door into 173\u201d, the room you are in; 192 and the map give the eastern door to 176.', a:'To 176', b:'As printed: 173'},
    {k:'rTal', q:'What does one charge of the Talisman of Wandering Monster Protection do?', why:'It ensures you never meet a Wandering Monster on the level you are in, and it has only two charges.', a:'No Wandering Monsters on that level from then on', b:'No Wandering Monsters on one walk'}],
  /* for the path-finding tests: where a step worked out in code can lead */
  fnTargets(st, noCorr){ const f = st.f, out = [];
    const corr = d => { const l = lvOf(d); if(noCorr) return []; if(!l) return []; return Object.keys(WALK[l].doors).filter(b => b !== d && WALK[l].doors[b] === WALK[l].doors[d]).map(b => DOORTO[b] === 'thru129' ? '129' : DOORTO[b]); };
    if(f === 'walk') for(const d of st.d || []) out.push(...corr(d));
    if(f === 'walkBack') out.push(...corr('164w'));
    if(f === 'walkGo' || f === 'arrive') out.push(DOORTO[st.b || st.d]);
    if(f === 'maze') for(const [, t] of MAZE[st.r] || []) out.push(t === 'E' ? '74' : t);
    if(f === 'misprint') out.push(st.ok, st.pr);
    if(f === 'lionRun') out.push('38', '52');
    if(f === 'tele') out.push(st.to);
    if(f === 'east173') out.push('176', '173');
    if(f === 'pitDie') out.push(st.to, '81');
    if(f === 'final') out.push('201');
    if(f === 'k144' || f === 'thru129') out.push(...corr('129n'), ...corr('129e'));
    if(f === 'cross105') out.push(...corr('105w'));
    if(f === 'antsOut' || f === 'ants') out.push(...corr('90'), '110');
    if(f === 'gollHits') out.push('137');
    if(f === 'wizard') out.push('142', '102', '87');
    if(f === 'minches') out.push('113', '126', '87');
    if(f === 'botas') out.push('146', '102');
    if(f === 'carrot') out.push('123');
    if(f === 'twisted') out.push('123', '77', ...corr('92'));
    if(f === 'zapper') out.push(...corr('140'));
    if(f === 'pit96') out.push(...corr('96w'));
    if(f === 'pit95') out.push('110');
    if(f === 'vampires' || f === 'vampFight') out.push('151', ...corr('156'));
    if(f === 'urnDjinns') out.push(...corr('162'));
    if(f === 'dead14') out.push('65', '3');
    return out.filter(Boolean).map(String); },
  begin(c){ c.sf = c.sf || {}; },
  pdfPage(sec, np){ const n = PG[String(sec)] || 9; return Math.min(np || 999, n); }
};
FN.resTry = function(c, st, H){ const v = c.g.lastRoll; F_(c).resN = num(F_(c).resN) + 1; if(v >= 10){ c.lp = H.cap(c); F_(c).noSpell = 3; H.say(c, 'The Resurrection Spell works: you rise with all your LIFE POINTS.'); return st.rest || []; } c.g.noRes = true; return [die('The Resurrection Spell fails.')]; };
const F_ = c => (c.sf = c.sf || {});
const num = v => (+v || 0);
window.BOOKS.gq3 = book;
})();
