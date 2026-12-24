/* Dave Morris and Jamie Thomson, The War-Torn Kingdom (Fabled Lands 1, 1995). Sections 1 to 680.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by flg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const ep = (n, why, o) => Object.assign({t:'ep', n, why}, o||{});
const heal = why => ({t:'ep', n:999, full:true, why});
const gold = (n, why) => ({t:'gold', n, why});
const pay = (n, why) => ({t:'gold', n:-n, why});
const item = (...n) => ({t:'item', n});
const drop = (...n) => ({t:'drop', n});
const cw = (...n) => ({t:'cw', n}), uncw = (...n) => ({t:'uncw', n});
const title = n => ({t:'title', n}), bless = n => ({t:'bless', n}), unbless = n => ({t:'unbless', n});
const god = n => ({t:'god', n}), res = (sec, at) => ({t:'res', sec, at});
const ill = (n, m, k) => ({t:'ill', n, m, k}), cure = (k, n) => ({t:'cure', k, n});
const abil = (k, n, why) => ({t:'abilAdd', k, n, why});
const tick = sec => ({t:'tick', sec});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
/* an ability roll: two dice + the ability, more than the Difficulty succeeds */
const AR = (a, d, y, n, o) => Object.assign({t:'abil', a, d, y:A(y), n:A(n)}, o||{});
/* plain dice: rows [lo, hi, steps] */
const roll = (q, n, rows, o) => Object.assign({t:'roll', q, n, tbl:(rows||[]).map(r => [r[0], r[1], A(r[2])])}, o||{});
/* a roll against your Rank: at or under your Rank goes to yes */
const vsRank = (q, n, yes, no, o) => Object.assign({t:'roll', q, n, cmp:'rank', yes:A(yes), no:A(no)}, o||{});
/* a fight: foes [name, COMBAT, Defense, Stamina]; win, lose (else death); seq: one at a time */
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes}, o||{}); for(const k of ['win','lose','after']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); if(f.stop) f.stop = [f.stop[0], A(f.stop[1])]; return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const die = x => ({t:'die', x});
const lose = (n, q, o) => Object.assign({t:'lose', n, q}, o||{});
const rank = () => ({t:'rank'});
const away = (bk, sec, back) => ({t:'away', book:bk, sec, back:back!=null ? String(back) : undefined});
const num = (q, k, o) => Object.assign({t:'num', q, k}, o||{});
const pick = (q, o, x) => Object.assign({t:'pick', q, o}, x||{});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const opt = (q, ...o) => ch(q, ...o.map(x => [x[0], A(x[1]), x[2]]), ['Leave it', []]);
const take = (...its) => its.map(x => opt(`Take the ${String(x).replace(/\s*\(.*$/, '')}?`, ['Take it', item(x)]));
const CW = n => 'cw:' + n;
const BOG = 'Over the Blood-Dark Sea', CGG = 'Cities of Gold and Glory', PHD = 'The Plains of Howling Darkness', CHF = 'The Court of Hidden Faces', LRS = 'Lords of the Rising Sun';
/* market rows: [name, to buy, to sell, kind, weapon bonus, group] */
const ARM = (b1, b2, b3, b4, b5, b6) => [['Leather (Defense +1)', ...b1, 'armor'], ['Ring mail (Defense +2)', ...b2, 'armor'], ['Chain mail (Defense +3)', ...b3, 'armor'], ['Splint armor (Defense +4)', ...b4, 'armor'], ['Plate armor (Defense +5)', ...b5, 'armor'], ['Heavy plate (Defense +6)', ...b6, 'armor']].map(r => [...r.slice(0, 4), 0, 'Armor']);
const WPN = (w0, w1, w2, w3) => [['A weapon without COMBAT bonus', ...w0, 'weapon', 0], ['A weapon with COMBAT +1', ...w1, 'weapon', 1], ['A weapon with COMBAT +2', ...w2, 'weapon', 2], ['A weapon with COMBAT +3', ...w3, 'weapon', 3]].map(r => [...r, 'Weapons']);
const ROW = (grp, n, b, s) => [n, b, s, 'item', 0, grp];
const shop = (rows, then, o) => Object.assign({t:'shop', rows, weapon:rows.some(r => r[3] === 'weapon'), then:A(then)}, o||{});
const X = null;
const harbor = (o, then) => Object.assign({t:'harbor', then:A(then)}, o);
const CARGO = (fu, gr, me, mi, sp, te, ti) => ({Furs:fu, Grain:gr, Metals:me, Minerals:mi, Spices:sp, Textiles:te, Timber:ti});
