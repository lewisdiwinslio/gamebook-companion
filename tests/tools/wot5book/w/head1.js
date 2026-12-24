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
/* the flags of the campaign: who your allies are, whose battle plan you took, what you learned in Honoric's camp */
const ALLY = a => flag('ally', a), PLAN = p => flag('plan', p);
/* the Old One on the field of battle (on horseback: your fists and the Sceptre, no kicks or throws); p = [punch, sceptre, horse] */
const OLD = 'The Old One';
const oldNext = (p, noHorse) => ch('The Old One closes in again.', ['A Tiger\'s Paw punch', p[0]], ['Hack at it with your Sceptre', p[1]], noHorse ? null : ['Spur your horse into it', p[2]]);
const oldHits = (p, hitTo, noHorse) => fa(OLD, 7, '1D+2', {id:'old', note:'It swings its glowing mace at your ribs.', hit:[to(hitTo)], miss:[oldNext(p, noHorse)]});
const oldPunch = (p, win, hitTo) => atk('punch', 'old', OLD, 7, 22, {label:'The Tiger\'s Paw punch', win, then:[oldHits(p, hitTo)]});
const oldSceptre = (p, win, hitTo) => atk('other', 'old', OLD, 8, 22, {label:'The Sceptre (1 Die + 3; Inner Force cannot double it)', dmg:'1D+3', noIF:true, win, then:[oldHits(p, hitTo)]});
const oldHorse = (p, hitTo) => [note('Your horse shies from the creature, and the Old One darts in.'), oldHits(p, hitTo, true)];
