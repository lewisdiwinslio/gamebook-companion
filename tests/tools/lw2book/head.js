/* Joe Dever, Fire on the Water (Lone Wolf 2, 1984; the Project Aon edition). Sections 1 to 350.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by lwg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const ep = (n, why, o) => Object.assign({t:'ep', n, why}, o||{});
const cs = (n, why, o) => Object.assign({t:'cs', n, why}, o||{});
const gold = (n, why) => ({t:'gold', n, why});
const pay = n => ({t:'pay', n});
const item = (...n) => ({t:'item', n});
const meals = n => ({t:'mealAdd', n});
const meal = (o) => Object.assign({t:'meal'}, o||{});
const special = (n, end) => ({t:'special', n, end});
const weapon = n => ({t:'weapon', n});
const drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
/* a pick from the Random Number Table: rows [lo, hi, steps] */
const rn = (q, ...rows) => ({t:'rn', q, tbl:rows.map(r => [r[0], r[1], A(r[2])])});
const foe = (n, cs, end, o) => Object.assign({n, cs, end}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes:Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','after','winAtTo','loseAtTo','lose']) if(f[k]!=null) f[k] = A(f[k]); if(f.evade && f.evade.to!=null) f.evade.to = A(f.evade.to); return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const lose = (n, what, q) => ({t:'lose', n, what, q});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const take = (label, steps) => [label, A(steps)];
/* optional finds: take each or leave it */
const opt = (q, ...o) => ch(q, ...o.map(x => [x[0], A(x[1])]), ['Leave it', []]);
const SIX = 'disc:Sixth Sense', CAM = 'disc:Camouflage', HUNT = 'disc:Hunting', TRACK = 'disc:Tracking', HEAL = 'disc:Healing', WS = 'disc:Weaponskill', MSH = 'disc:Mindshield', MB = 'disc:Mindblast', AK = 'disc:Animal Kinship', MOM = 'disc:Mind Over Matter';
const VORDAK = {mindCS:2, note:'It attacks with its Mindforce: −2 Combat Skill unless you have Mindshield.'};
def('start', note('You set out from the Royal Armoury with the Seal of Hammerdal, your gold and the two items you chose.'), to(1));
/* undead foes: the Sommerswerd doubles their losses */
const und = (n, cs, end, o) => foe(n, cs, end, Object.assign({undead:true, mbImmune:true}, o||{}));
/* a pick whose result sets an amount: f(n) gives the steps for each number 0-9 */
const rnEach = (q, f) => ({t:'rn', q, tbl:[0,1,2,3,4,5,6,7,8,9].map(n => [n, n, A(f(n))])});
const LAUM = 'has:Laumspur|has:Laumspur Potion';
/* choose n of a list of finds, one at a time */
const pickN = (q, n, items) => n <= 0 || !items.length ? [] : [ch(`${q} (${n} to choose)`, ...items.map((it, i) => [it[0], [...A(it[1]), ...pickN(q, n - 1, items.filter((_, j) => j !== i))]]), ['Take no more', []])];
const SEAL = 'has:Seal of Hammerdal', SPEAR = 'has:Magic Spear', SOMM = 'has:Sommerswerd';
