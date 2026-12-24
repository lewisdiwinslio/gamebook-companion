const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const ACRO = 'skill:Acrobatics', ARROW = 'skill:Arrow Cutting', POIS = 'skill:Immunity to Poisons', FEIGN = 'skill:Feigning Death', ESC = 'skill:Escapology', NEED = 'skill:Poison Needles', LOCK = 'skill:Picking Locks', CLIMB = 'skill:Climbing', SHUR = 'shur>=1';
const SHIN = 'skill:Shin-Ren', YUBI = 'skill:Yubi-Jutsu', IF1 = 'ifc>=1';
const chn = (q, none, ...o) => Object.assign(ch(q, ...o), {none:A(none)});
const HINT = (...n) => n.map(x => ({t:'goto', to:String(x)}));
/* a roll of two dice against a Defense: more than it and the blow lands (on you, or by you) */
const dodge = (q, d, miss, hit) => roll(`${q} Your Defense is ${d}: two dice, more than ${d} and you are hit.`, 2, [2, d, A(miss)], [d + 1, 12, A(hit)]);
const block = (q, d, ok, bad) => roll(`Block: ${q} Two dice, less than ${d} and you succeed.`, 2, [2, d - 1, A(ok)], [d, 12, A(bad)]);
const plain = (q, d, hit, miss) => roll(`${q} Two dice, with no Modifiers: more than ${d} succeeds.`, 2, [d + 1, 12, A(hit)], [2, d, A(miss)]);
const yatk = (kind, id, n, d, end, o, plus) => iff(YUBI, [atk(kind, id, n, d, end, Object.assign({}, o, {dmg:`1D+${(kind === 'kick' ? 2 : 0) + plus}`, label:(o.label || '') + ` (Yubi-Jutsu: +${plus} damage)`}))], [atk(kind, id, n, d, end, o)]);

