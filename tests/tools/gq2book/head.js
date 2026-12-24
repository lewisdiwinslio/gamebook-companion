/* J. H. Brennan, The Den of Dragons (GrailQuest 2, 1984). Sections 1 to 173, Merlin's Route Map, Stonemarten Village
   (the village map is a choice of its numbered places), Dragon Cavern, and the Dreamtime (d2 to d12). Game mechanics only:
   no text from the book is reproduced here; read each section in your copy. Step types are run by gqg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG={"1": 15, "2": 15, "3": 15, "4": 17, "5": 25, "6": 25, "7": 25, "8": 26, "9": 26, "10": 26, "11": 26, "12": 27, "13": 27, "14": 28, "15": 28, "16": 28, "17": 29, "18": 29, "19": 29, "20": 30, "21": 30, "22": 30, "23": 31, "24": 31, "25": 32, "26": 33, "27": 33, "28": 33, "29": 34, "30": 34, "31": 34, "32": 34, "33": 34, "34": 35, "35": 35, "36": 35, "37": 35, "38": 36, "39": 36, "40": 37, "41": 37, "42": 38, "43": 39, "44": 39, "45": 39, "46": 39, "47": 40, "48": 41, "49": 41, "50": 42, "51": 42, "52": 43, "53": 43, "54": 43, "55": 43, "56": 44, "57": 44, "58": 45, "59": 45, "60": 46, "61": 46, "62": 47, "63": 47, "64": 48, "65": 48, "66": 49, "67": 49, "68": 49, "69": 49, "70": 49, "71": 49, "72": 50, "73": 50, "74": 50, "75": 50, "76": 51, "77": 51, "78": 51, "79": 52, "80": 52, "81": 52, "82": 53, "83": 53, "84": 53, "85": 54, "86": 54, "87": 55, "88": 56, "89": 56, "90": 56, "91": 56, "92": 58, "93": 58, "94": 58, "95": 59, "96": 60, "97": 61, "98": 61, "99": 61, "100": 62, "101": 63, "102": 64, "103": 64, "104": 65, "105": 65, "106": 65, "107": 66, "108": 67, "109": 67, "110": 67, "111": 67, "112": 67, "113": 67, "114": 68, "115": 69, "116": 69, "117": 70, "118": 70, "119": 71, "120": 71, "121": 74, "122": 74, "123": 75, "124": 75, "125": 75, "126": 75, "127": 76, "128": 77, "129": 77, "130": 77, "131": 79, "132": 79, "133": 79, "134": 80, "135": 81, "136": 81, "137": 81, "138": 82, "139": 82, "140": 83, "141": 83, "142": 84, "143": 84, "144": 85, "145": 85, "146": 85, "147": 85, "148": 85, "149": 85, "150": 86, "151": 86, "152": 87, "153": 87, "154": 88, "155": 88, "156": 88, "157": 89, "158": 89, "159": 89, "160": 89, "161": 92, "162": 92, "163": 93, "164": 93, "165": 93, "166": 94, "167": 95, "168": 95, "169": 95, "170": 95, "171": 96, "172": 96, "173": 98}; PG.start = 14; PG.route = 23; PG.village = 3; PG.mx = 69;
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
const RABBITWIN = () => ch('The White Rabbit is dead.', ['Return to 65 and think again', 65], ['Return to 11, where you will find a second White Rabbit', 11]);
const PITOUT = () => iff('has:Rope|has:Climbing spikes', [note('With your climbing equipment you climb out of the pit.'), to('village')], [die('With no climbing equipment you are stuck in the pit until you starve.')]);
const WAYS102 = () => ch('The Wraith is gone. Which exit?', ['South', 108], ['North-west', 99], ['East', 112]);
const WAYS130 = () => ch('Two passages lead out of the cave.', ['To 138', 138], ['To 128', 128]);
const SNAKE = (lo, hi, after) => iff('has:Snake Venom Antidote', [drop('Snake Venom Antidote'), note('The snake bites you, but your Snake Venom Antidote neutralizes the poison.'), ...after],
  [iff('f:pip', [unflag('pip'), note('The snake bites you, but your P.I.P. spell makes you immune.'), ...after],
    [roll(`The snakebite: ${lo} to ${hi} and it is lethal`, 2, [[lo, hi, DEATH], [hi + 1, 12, after]])])]);
