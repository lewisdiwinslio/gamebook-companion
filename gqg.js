/* Guided play for J. H. Brennan's GrailQuest books. You are Pip, Merlin's apprentice: LIFE POINTS (two dice times four),
   Excalibur Junior, the dragonskin jacket, Firefinger Lightning Bolts, Fireballs, Healing Potions and salve, Sleep and the
   Dreamtime, Friendly Reactions and Bribery, EXPERIENCE. When Pip dies you go back to the start of the adventure, and the
   foes you killed stay dead. Every roll waits for a tap; only the LIFE POINTS at the start are rolled for you.
   Book files (books/gq1.js ...) hold the mechanics of each section; no text from the books is reproduced here. */
window.GQG = function(api){
const {esc, rnd, num, rec} = api;
const B = () => window.BOOKS || {};
const book = c => c.g && B()[c.g.book];
const clone = o => JSON.parse(JSON.stringify(o));
const norm = s => String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const say = (c, t) => { c.g.log.unshift(t); c.g.log = c.g.log.slice(0, 80); };
const d6 = () => rnd(6), roll = n => Array.from({length:n}, d6), sum = a => a.reduce((x, y) => x + y, 0);
const IDLE = [[5,2],[3,6],[4,1],[6,3],[2,5],[1,4]];
const PIPS = {1:[[50,50]],2:[[29,29],[71,71]],3:[[28,28],[50,50],[72,72]],4:[[29,29],[71,29],[29,71],[71,71]],5:[[28,28],[72,28],[50,50],[28,72],[72,72]],6:[[30,26],[70,26],[30,50],[70,50],[30,74],[70,74]]};
const dieFace = v => `<svg class="die idle" viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="22" class="ds"/><rect x="4" y="4" width="92" height="84" rx="22" class="db"/>${PIPS[v].map(([x,y])=>`<circle cx="${x}" cy="${y-3}" r="8.5" class="pip"/>`).join('')}</svg>`;
function diceBtn(a, label, n, v, hint){ const k = Math.max(1, n||2), faces = []; for(let i=0;i<k;i++) faces.push(dieFace(IDLE[(label.length+i)%6][i%2]));
  return `<button class="dicebtn" data-a="${a}"${v!=null?` data-v="${esc(v)}"`:''} data-n="${k}"><span class="dtray">${faces.join('')}</span><span class="dlab">${esc(label)}</span><span class="dhint">${esc(hint || `Tap to roll ${k} ${k===1?'die':'dice'}`)}</span></button>`; }
const L = (t, sub) => `<p class="gq">${t}</p>${sub ? `<p class="hint" style="margin-top:4px">${sub}</p>` : ''}`;
const sgn = v => (num(v) >= 0 ? '+' : '−') + Math.abs(num(v));
const F = c => (c.sf = c.sf || {});
const P = c => (c.pp = c.pp || {});           /* what lasts through death: foes killed, curses, the Lady's spell */
const inv = c => (c.inv = c.inv || []);
const nk = s => norm(s);
const has = (c, n) => inv(c).some(x => nk(x) === nk(n));
const rul = (c, k) => ((F(c).rul || {})[k]) || 'a';
const cap = c => num(c.lpS) + num(c.perm);
const luck = c => has(c, 'Luckstone');
function chgLP(c, n, o){ o = o || {}; const b = num(c.lp);
  if(n < 0 && num(c.buf) > 0 && !o.noBuf){ const t = Math.min(num(c.buf), -n); c.buf -= t; n += t; if(t) say(c, `The Lady's draught takes ${t} of it (${c.buf} left).`); }
  let v = b + n; if(n > 0 && !o.over) v = Math.min(v, Math.max(b, cap(c))); c.lp = Math.max(0, v);
  if(c.lp !== b) say(c, `LIFE POINTS ${b} → ${c.lp}${o.why ? ' · ' + o.why : ''}.`); else if(n > 0) say(c, `Your LIFE POINTS are already at their full ${b}.`); }
function addExp(c, n, why){ c.exp = num(c.exp) + n; say(c, `+${n} EXPERIENCE${why ? ' · ' + why : ''} (${c.exp}).`);
  while(num(c.exp) >= (num(c.permE) + 1) * 20){ c.permE = num(c.permE) + 1; c.perm = num(c.perm) + 1; c.lp = num(c.lp) + 1; say(c, `20 EXPERIENCE: you gain a PERMANENT LIFE POINT (${num(c.perm)}).`); } }
const mapOf = (c, key) => { c.maps = c.maps || {}; return c.maps[key] = c.maps[key] || {n:{}, e:{}}; };
const mark = (c, txt) => { if(!c.g || !c.g.sec || c.g.sec === 'start') return; const M = mapOf(c, c.g.book), s = c.g.sec, n = M.n[s] = M.n[s] || {v:0, notes:[]}; if(!n.notes.includes(txt)){ n.notes.push(txt); n.notes = n.notes.slice(-5); } };
function markK(c, k){ if(!c.g || !c.g.sec || c.g.sec === 'start') return; const M = mapOf(c, c.g.book), s = c.g.sec, n = M.n[s] = M.n[s] || {v:0, notes:[]}; n.k = n.k || {}; n.k[k] = 1; }

/* conditions: has:item, f:flag, p:flag (lasting), killed:id, gold>=N, lp<N, ff>0, fb>0, seen:sec, rul:k=v, !x, a|b, [and] */
function test(c, t){
  if(Array.isArray(t)) return t.every(x => test(c, x));
  if(typeof t === 'function') return !!t(c);
  t = String(t); if(t[0] === '!') return !test(c, t.slice(1));
  if(t.includes('|')) return t.split('|').some(x => test(c, x));
  let m;
  if((m = t.match(/^has:(.+)$/))) return has(c, m[1]);
  if((m = t.match(/^f:(.+)$/))) return !!F(c)[m[1]];
  if((m = t.match(/^p:(.+)$/))) return !!P(c)[m[1]];
  if((m = t.match(/^killed:(.+)$/))) return !!(P(c).killed || {})[m[1]];
  if((m = t.match(/^seen:(.+)$/))) return !!(((c.maps||{})[c.g.book]||{n:{}}).n[m[1]]);
  if((m = t.match(/^rul:(\w+)=(\w)$/))) return rul(c, m[1]) === m[2];
  if((m = t.match(/^(gold|lp|ff|fb|pot|salve|exp)(>=|<=|>|<|=)(-?\d+)$/))){ const v = num(c[m[1]]), n = +m[3]; return m[2]==='>=' ? v>=n : m[2]==='<=' ? v<=n : m[2]==='>' ? v>n : m[2]==='<' ? v<n : v===n; }
  const bk = book(c) || {}; if(bk.test){ const r = bk.test(c, t); if(r !== undefined) return !!r; }
  return false;
}

/* ---------- sections ---------- */
function keyFor(c){ const b = B(), n = norm(c.book); if(!n) return null; for(const k in b){ if(b[k].sys !== 'gq') continue; const t = norm(b[k].title); if(t && (n === t || n.includes(t) || t.includes(n))) return k; } return null; }
function kit(c, bk, full){ const K = full ? bk.kit : bk.kit0 || bk.kit; c.inv = (K.inv || []).slice(); c.gold = 0; c.ff = num(K.ff); c.fb = num(K.fb); c.pot = num(K.pot); c.salve = num(K.salve); c.buf = 0; c.glob = 0; }
function start(c, key, at){
  const bk = B()[key];
  c.g = {book:key, sec:null, q:[], log:[], over:null};
  c.path = c.path || []; F(c); P(c);
  if(bk.begin) bk.begin(c);
  enter(c, at || bk.start);
}
function markWait(a){ if(!Array.isArray(a)) return; for(const x of a){ if(!x || typeof x !== 'object') continue;
  if(x.t === 'goto'){ if(/^\w+$/.test(String(x.to))) x.w = 1; continue; }
  if(x.t === 'choose'){ for(const o of x.o || []) if(Array.isArray(o[1])) markWait(o[1].filter(y => y && y.t !== 'goto')); continue; }
  for(const k of ['y','n','yes','no','win','lose','then','after','ok','fail','ko']) if(Array.isArray(x[k])) markWait(x[k]);
  if(Array.isArray(x.tbl)) for(const r of x.tbl) markWait(r[2]); } }
function enter(c, id){
  const bk = book(c), sec = bk.S[id];
  if(typeof globalThis.__enterHook === 'function') globalThis.__enterHook(id);
  if(!sec){ say(c, `Section ${id} is missing from the guide. Tell Claude about it.`); c.g.q = []; return; }
  const from = c.g.sec; id = String(id);
  if(id !== 'start' && num(c.lp) > 0 && !/^d/.test(id)) snapTake(c, id);
  if(from !== id) c.g.prev = from;
  c.g.sec = id; c.g.fight = null; c.g.rr = null;
  if(id !== 'start'){ c.path.push(id); c.path = c.path.slice(-400); }
  { const M = mapOf(c, c.g.book); if(!M.n[id]){ M.k = num(M.k) + 1; M.n[id] = {v:0, notes:[], o:M.k}; } M.n[id].v++;
    if(from && from !== id){ const k = from + '>' + id; M.e[k] = (M.e[k]||0) + 1; } }
  say(c, id === 'start' ? (bk.startLine || `You begin ${bk.title}.`) : /^d/.test(id) ? `Dreamtime ${id.slice(1)}.` : `Turn to ${id}.`);
  const steps = clone(sec.s || []);
  /* lingering effects: a headache for six Sections, blood poisoning in the next Section */
  const pre = [];
  if(num(F(c).headache) > 0 && !/^d/.test(id)){ F(c).headache--; if(!F(c).headache) pre.push({t:'note', x:'Your headache has gone.'}); }
  if(F(c).bloodp){ delete F(c).bloodp; pre.push({t:'lp', n:-1, why:'blood poisoning'}); }
  markWait(steps); c.g.q = [...pre, ...steps]; run(c);
}
function finish(c, kind, why){
  const bk = book(c); c.g.over = kind; c.g.q = []; c.g.fight = null;
  c.done = c.done || {}; c.done[c.g.book] = kind;
  const Lb = api.lib(), lid = bk.id; Lb[lid] = Lb[lid] || {}; Lb[lid].own = true; Lb[lid].st = kind === 'win' ? 'done' : 'dead';
  if(kind === 'dead'){ mark(c, 'died here'); markK(c, 'dead'); }
  say(c, why || (kind === 'dead' ? 'You are dead.' : 'Your adventure ends here.'));
}
function die(c, why){ const bk = book(c); if(why) say(c, why); markK(c, 'dead'); c.g.q = []; c.g.fight = null; return enter(c, bk.death || '14'); }
const WAITS = ['choose','roll','fight','num','pick','fr','bribe','secret','poem','lose','luck'];
function run(c){
  let guard = 0;
  while(c.g && !c.g.over && c.g.q.length && guard++ < 400){
    const st = c.g.q[0], bk = book(c);
    switch(st.t){
      case 'note': c.g.q.shift(); say(c, st.x); break;
      case 'goto': if(st.w && !st.go) return; c.g.q.shift(); return enter(c, String(st.to));
      case 'end': c.g.q.shift(); return finish(c, st.k || 'dead', st.x);
      case 'die': c.g.q.shift(); return die(c, st.x);
      case 'lp': c.g.q.shift(); { const n = st.half ? -Math.floor(num(c.lp) / 2) : st.full ? cap(c) - num(c.lp) : st.n; chgLP(c, n, {why:st.why, noBuf:st.noBuf}); if(num(c.lp) <= 0) return die(c); } break;
      case 'gold': c.g.q.shift(); { const b = num(c.gold); c.gold = Math.max(0, b + st.n); say(c, st.n >= 0 ? `+${st.n} Gold Pieces${st.why ? ' · ' + st.why : ''} (${c.gold}).` : `You lose ${b - c.gold} Gold Pieces${st.why ? ' · ' + st.why : ''} (${c.gold} left).`); } break;
      case 'item': c.g.q.shift(); for(const n of [].concat(st.n)){ inv(c).push(n); say(c, `You take: ${n}.`); mark(c, n); markK(c, 'find'); } break;
      case 'drop': c.g.q.shift(); for(const n of [].concat(st.n)){ const i = inv(c).findIndex(x => nk(x) === nk(n)); if(i >= 0){ inv(c).splice(i, 1); say(c, `${n} is gone.`); } } break;
      case 'exp': c.g.q.shift(); addExp(c, st.n || 1, st.why); break;
      case 'flag': c.g.q.shift(); F(c)[st.k] = st.v === undefined ? true : st.v; break;
      case 'unflag': c.g.q.shift(); delete F(c)[st.k]; break;
      case 'pflag': c.g.q.shift(); P(c)[st.k] = st.v === undefined ? true : st.v; break;
      case 'count': c.g.q.shift(); c[st.k] = Math.max(0, num(c[st.k]) + st.n); break;
      case 'if': c.g.q.shift(); { const s = clone(test(c, st.c) ? st.y || [] : st.n || []); markWait(s); c.g.q.unshift(...s); } break;
      case 'fn': { c.g.q.shift(); const r = bk.fn[st.f](c, st, H); if(r === 'stop') return; if(Array.isArray(r)){ markWait(r); c.g.q.unshift(...r); } if(c.g.over) return; break; }
      case 'choose': { const ok = st.o.filter(o => !o[2] || test(c, o[2]));
        if(!ok.length){ c.g.q.shift(); if(st.none){ const s = clone(st.none); markWait(s); c.g.q.unshift(...s); } else say(c, 'None of these choices fits what you have.'); break; }
        return; }
      case 'fight': if(!c.g.fight && !initFight(c, st)) break; return;
      default: if(WAITS.includes(st.t)) return; c.g.q.shift();
    }
  }
}
const H = {say:(...a) => say(...a), test:(...a) => test(...a), chgLP:(...a) => chgLP(...a), has:(...a) => has(...a), F:(...a) => F(...a), P:(...a) => P(...a), finish:(...a) => finish(...a), die:(...a) => die(...a), addExp:(...a) => addExp(...a), inv:(...a) => inv(...a), roll, sum, num, rec, cap:(...a) => cap(...a), kit:(...a) => kit(...a), rollLP:(...a) => rollLP(...a), enter:(...a) => enter(...a), run:(...a) => run(...a), clone};

/* ---------- plain dice: rows [lo, hi, steps]; the Luckstone can move a roll by 3 either way ---------- */
function rollView(c, st){ const n = st.n || 2, R = c.g.rr;
  if(R) return `${L(esc(st.q || 'Roll the dice'), `You rolled ${R.v}. Your Luckstone lets you add or take away 3.`)}<div class="gopts"><button data-a="qluck" data-v="3"><span>Add 3 (${R.v + 3})</span></button>${R.v - 3 >= num(st.n || 2) ? `<button data-a="qluck" data-v="-3"><span>Take away 3 (${R.v - 3})</span></button>` : ''}<button data-a="qluck" data-v="0"><span>Keep ${R.v}</span></button></div>`;
  return `${L(esc(st.q || 'Roll the dice'), st.hint ? esc(st.hint) : '')}${diceBtn('qroll', st.btn || `Roll ${n} ${n === 1 ? 'die' : 'dice'}`, n)}`; }
function rollDo(c){ const st = c.g.q[0]; if(!st || st.t !== 'roll' || c.g.rr) return; const n = st.n || 2, d = roll(n), v = sum(d) + num(st.add);
  rec(st.q || 'Roll', d, 6, num(st.add), ''); say(c, `You roll ${d.join(' + ')}${st.add ? ' ' + sgn(st.add) : ''} = ${v}.`); c.g.lastDice = d;
  if(luck(c) && st.luck !== false){ c.g.rr = {v}; return; } rollApply(c, v); }
function rollApply(c, v){ const st = c.g.q[0]; c.g.rr = null; c.g.lastRoll = v; c.g.q.shift();
  if(st.k) F(c)[st.k] = v;
  if(st.hurt) c.g.q.unshift({t:'lp', n:-v, why:st.why});
  if(st.heal) c.g.q.unshift({t:'lp', n:v, why:st.why});
  const T = st.tbl || [], row = T.find(r => v >= r[0] && v <= r[1]) || (T.length ? (v < T[0][0] ? T[0] : T[T.length - 1]) : null); if(row){ const s = clone(row[2]); markWait(s); c.g.q.unshift(...s); } run(c); }

/* ---------- fights ----------
   foes: [{n, lp, hit (the roll a foe needs), dmg (its extra damage), arm (its armor), id, undead (your least roll that counts),
   kill (a straight roll that kills it; it has no LIFE POINTS), mark}]
   first: 'you' | 'foe' | 'roll' (one die each, highest first) | 'die1' (one die: more than 1 and you strike first)
   you: {hit, add (extra on your rolls), noArmour, noWeapons}; seq: 'zombie' (two strikes of yours, then each foe), 'each' (you, then each foe)
   poison: 'spider' | 'vampire' | 'snake'; bolts: the foe's own Lightning Bolts; magic: the magic duck works here */
const wpnOf = c => { const W = F(c).wpn || 'ej'; return W === 'ej' && !has(c, 'Excalibur Junior') ? (has(c, 'Dagger') ? 'dagger' : 'fist') : W === 'dagger' && !has(c, 'Dagger') ? 'fist' : W; };
const myNeed = (c, st) => { const W = wpnOf(c), base = num((st.you || {}).hit) || (W === 'ej' && !(st.you || {}).noWeapons ? 4 : rul(c, 'rHit') === 'b' ? 7 : 6);
  return Math.max(base, num(F(c).headache) > 0 ? 8 : 0); };
const myBonus = (c, st) => { if((st.you || {}).noWeapons) return num((st.you || {}).dmg); const W = wpnOf(c); return (W === 'ej' ? 5 : W === 'dagger' ? 2 : 0) + num((st.you || {}).dmg); };
const myArmour = (c, st) => (st.you || {}).noArmour || !has(c, 'Dragonskin jacket') ? num((st.you || {}).arm) : 4 + num((st.you || {}).arm);
function initFight(c, st){
  const list = st.foes.map((x, i) => Object.assign({lp0:x.lp, i, hit:x.hit || (rul(c, 'rHit') === 'b' ? 7 : 6), dmg:0, arm:0, hits:0, row:0}, clone(x)));
  /* foes killed on an earlier journey are only ghosts now */
  const ghosts = list.filter(x => x.id && (P(c).killed || {})[x.id]);
  if(ghosts.length === list.length && list.length){ say(c, `${list.map(x => x.n).join(', ')}: only harmless ghosts now, since you killed ${list.length > 1 ? 'them' : 'it'} before.`); c.g.q.shift(); const s = clone(st.ghost || st.win || []); markWait(s); c.g.q.unshift(...s); return false; }
  c.g.fight = {list, ph:'pre', rnd:0, last:null, queue:[], strikes:0, lp0me:num(c.lp)};
  if(st.fr === false && !st.bribe) startBlows(c, st);
  return true; }
function startBlows(c, st){ const f = c.g.fight; f.ph = 'order';
  let first = st.first || 'you'; if(/^f:/.test(first)){ const k = first.slice(2); first = F(c)[k] ? 'foe' : 'you'; delete F(c)[k]; }
  if(P(c).halfZombie && first !== 'foe') { first = 'foe'; say(c, 'Being half a Zombie, you never get the first strike.'); }
  if(first === 'you'){ f.order = 'you'; buildRound(c, st, true); }
  else if(first === 'foe'){ f.order = 'foe'; buildRound(c, st, true); }
  else f.ph = first; }
function buildRound(c, st, firstRound){ const f = c.g.fight, alive = f.list.filter(x => x.lp > 0 || (x.kill && !x.dead)).map(x => x.i); const q = [];
  if(st.seq === 'zombie'){ q.push('you', 'you'); alive.forEach(i => q.push('foe:' + i)); }
  else if(f.order === 'foe' && firstRound){ alive.forEach(i => q.push('foe:' + i)); q.push('you'); }
  else { q.push('you'); alive.forEach(i => q.push('foe:' + i)); }
  if(f.order === 'foe' && firstRound && st.seq !== 'zombie') f.order = 'you';
  f.queue = q; f.ph = 'go'; f.rnd++; nextTurn(c, st); }
function nextTurn(c, st){ const f = c.g.fight;
  while(f.queue.length){ const t = f.queue[0]; if(t === 'you') return; const x = f.list[+t.split(':')[1]]; if(x && !x.dead && (x.lp > 0 || x.kill) && !x.held) return; if(x && x.held){ x.held--; f.last = `${x.n} is stuck fast in the globule.`; } f.queue.shift(); }
  buildRound(c, st, false); }
const live = f => f.list.filter(x => !x.dead && (x.kill ? true : x.lp > (x.koAt != null ? x.koAt : 5)));
function fightView(c, st){ const f = c.g.fight;
  const bar = (v, mx, cls) => { const p = mx > 0 ? Math.max(0, Math.min(100, Math.round(100 * v / mx))) : 0; return `<span class="bbar ${cls||''}${p<=25?' low':''}"><i style="width:${p}%"></i></span>`; };
  const rows = f.list.map(y => `<div class="bfoe${y.dead || (!y.kill && y.lp <= (y.koAt != null ? y.koAt : 5)) ? ' out' : ''}"><span class="bn">${esc(y.n)} <small>${y.kill ? `only a straight ${y.kill} or more destroys it` : `hits on ${y.hit}${y.dmg ? `, ${sgn(y.dmg)} damage` : ''}${y.arm ? `, armor ${y.arm}` : ''}${y.undead ? `; only ${y.undead} or more harms it` : ''}`}</small></span>${y.kill ? '' : bar(Math.max(0, y.lp), y.lp0)}<span class="bv">${y.kill ? (y.dead ? 'destroyed' : '') : `${Math.max(0, y.lp)}<small>/${y.lp0}</small>`}</span></div>`).join('');
  const need = myNeed(c, st), bonus = myBonus(c, st);
  const card = `<div class="bcard"><div class="bside"><div class="bhead">${f.list.length > 1 ? 'Your foes' : esc(f.list[0].n)}</div>${rows}</div><div class="bvs">vs</div><div class="bside"><div class="bhead">${esc(c.name || 'Pip')}</div><div class="bfoe"><span class="bn">LIFE POINTS <small>you hit on ${need}${bonus ? `, ${sgn(bonus)} damage` : ''}; armor ${myArmour(c, st)}</small></span>${bar(num(c.lp), cap(c), 'you')}<span class="bv">${num(c.lp)}<small>/${cap(c)}</small></span></div>${num(c.buf) ? `<p class="hint">The Lady's draught: ${num(c.buf)} more LIFE POINTS to spend first.</p>` : ''}</div></div>`;
  const last = f.last ? `<p class="hint">${esc(f.last)}</p>` : '';
  const head = `<div class="gfight"><p class="gfoe"><b>Combat</b>${f.rnd ? ` · round ${f.rnd}` : ''}</p>${card}${st.note ? `<p class="hint">${esc(st.note)}</p>` : ''}${last}`;
  if(f.ph === 'pre'){ const bc = st.bribe ? [0, 100, 500, 1000, 10000][st.bribe] * (st.bribeEach ? f.list.length : 1) : 0;
    return `${head}<div class="gopts">${st.fr !== false ? `<button data-a="qfr"><span>Test for a Friendly Reaction</span></button>` : ''}${st.bribe ? `<button data-a="qbribe"${num(c.gold) + num(c.gems) >= bc ? '' : ' disabled'}><span>Offer a bribe of ${bc} Gold Pieces</span></button>` : ''}<button data-a="qfightgo"><span>Fight</span></button></div></div>`; }
  if(f.ph === 'roll') return `${head}${diceBtn('qinit', 'Who strikes first?', 1, null, 'One die for you, one for your foe: the higher strikes first')}</div>`;
  if(f.ph === 'die1') return `${head}${diceBtn('qinit', 'Who strikes first?', 1, null, 'More than 1 and you strike first')}</div>`;
  const t = f.queue[0];
  if(t === 'you'){ const tg = live(f); const tsel = tg.length > 1 ? `<p class="hint">Strike at: ${tg.map(x => `<button class="chip${(f.tgt ?? tg[0].i) === x.i ? ' on' : ''}" data-a="qtgt" data-v="${x.i}" aria-pressed="${(f.tgt ?? tg[0].i) === x.i}">${esc(x.n)}</button>`).join(' ')}</p>` : '';
    const W = wpnOf(c), wsel = (st.you || {}).noWeapons ? '' : `<p class="hint">Weapon: ${[['ej','Excalibur Junior'],['dagger','the dagger'],['fist','your fists']].filter(([k]) => (k !== 'dagger' || has(c, 'Dagger')) && (k !== 'ej' || has(c, 'Excalibur Junior'))).map(([k, n]) => `<button class="chip${W === k ? ' on' : ''}" data-a="qwpn" data-v="${k}" aria-pressed="${W === k}">${n}</button>`).join(' ')}</p>`;
    const mag = (st.you || {}).noWeapons ? [] : [num(c.ff) > 0 ? `<button data-a="qff"><span>Firefinger: a Lightning Bolt, 10 damage (${num(c.ff)} left)</span></button>` : '', num(c.fb) > 0 ? `<button data-a="qfb"><span>Fireball Away! (${num(c.fb)} left)</span></button>` : '',
      has(c, 'Death Spell scroll') ? `<button data-a="qspell" data-v="death"><span>Read the Death Spell</span></button>` : '', has(c, 'Hypnotism Spell scroll') ? `<button data-a="qspell" data-v="hyp"><span>Read the Hypnotism Spell</span></button>` : '',
      num(c.glob) > 0 ? `<button data-a="qglob"><span>Fire a globule (${num(c.glob)} left)</span></button>` : '', st.magic && has(c, 'magic duck') && !F(c).duck ? `<button data-a="qduck"><span>Call the magic duck</span></button>` : ''].join('');
    const aim = st.aim ? `<p class="hint"><button class="chip${F(c).aim ? ' on' : ''}" data-a="qaim" aria-pressed="${!!F(c).aim}">${esc(st.aim.label)}</button></p>` : '';
    return `${head}${tsel}${wsel}${aim}${diceBtn('qatk', 'Your strike', 2, null, `Two dice: ${need} or more hits${luck(c) ? '; your Luckstone can add 3' : ''}`)}${mag ? `<div class="gopts">${mag}</div>` : ''}${st.flee ? `<div class="gopts"><button data-a="qflee"><span>${esc(st.flee[0])}</span></button></div>` : ''}</div>`; }
  if(f.luckAsk) return `${head}<div class="gopts"><button data-a="qfluck" data-v="3"><span>Use the Luckstone: add 3</span></button><button data-a="qfluck" data-v="0"><span>Keep the roll</span></button></div></div>`;
  const x = f.list[+String(t).split(':')[1]];
  return `${head}${x.auto ? `<div class="gopts"><button data-a="qdef"><span>${esc(x.n)} strikes: ${x.auto} LIFE POINTS</span></button></div>` : diceBtn('qdef', `${x.n} strikes`, 2, null, st.bolts && num(f.bolts ?? st.bolts) > 0 && !F(c).duck ? `A Lightning Bolt: 5 or more and it hits you for 10` : `Two dice: ${x.hit} or more hits you`)}</div>`; }
function strikeAt(c, st, x, d, extra){ const f = c.g.fight, tot = sum(d) + num((st.you || {}).add) + num(extra), A_ = st.aim && F(c).aim ? st.aim : null, need = A_ ? Math.max(myNeed(c, st), A_.need) : myNeed(c, st);
  if(x.kill){ if(tot >= x.kill){ x.dead = true; f.last = `You roll ${tot}: ${x.n} is destroyed.`; } else f.last = `You roll ${tot}: nothing short of a straight ${x.kill} will stop ${x.n}.`; return; }
  if(x.undead && tot < x.undead){ f.last = `You roll ${tot}: only ${x.undead} or more harms ${x.n}.`; return; }
  if(tot < need){ f.last = `You roll ${tot}: a miss (you need ${need}).`; return; }
  const raw = (tot - (A_ ? myNeed(c, st) : need) + (rul(c, 'rHit') === 'b' && myNeed(c, st) === 7 ? 1 : 0) + myBonus(c, st)) * (A_ ? A_.mult : 1), dm = Math.max(0, raw - num(x.arm));
  x.lp = Math.max(0, x.lp - dm); f.last = `You roll ${tot}: a hit for ${raw}${x.arm ? `, less ${x.arm} for armor` : ''}: ${x.n} loses ${dm} (${x.lp} left)${x.lp <= (x.koAt != null ? x.koAt : 5) ? (x.lp <= 0 ? ', dead' : ', knocked out') : ''}.`; }
function afterYou(c, st){ const f = c.g.fight; say(c, f.last); f.queue.shift(); if(!live(f).length || (st.lossTo && f.list.some(x => x.lp0 - x.lp >= st.lossTo))) return fightEnd(c, st, true); nextTurn(c, st); }
function target(c){ const f = c.g.fight, L_ = live(f); return L_.find(x => x.i === f.tgt) || L_[0]; }
function foeStrike(c, st, x, d){ const f = c.g.fight, tot = sum(d);
  if(x.auto){ f.last = `${x.n}: you lose ${x.auto}.`; return hurtMe(c, st, x.auto, x); }
  if(st.bolts && num(f.bolts ?? st.bolts) > 0 && !F(c).duck){ f.bolts = num(f.bolts ?? st.bolts) - 1;
    if(tot >= 5){ f.last = `${x.n} hurls a Lightning Bolt (${tot}): 10 damage (${f.bolts} bolts left).`; return hurtMe(c, st, 10, x, true); } f.last = `${x.n}'s Lightning Bolt misses (${tot}; ${f.bolts} left).`; return; }
  if(tot < x.hit){ f.last = `${x.n} rolls ${tot}: a miss.`; if(st.poison === 'vampire') x.row = 0; return; }
  const raw = tot - x.hit + (rul(c, 'rHit') === 'b' && x.hit === 7 ? 1 : 0) + num(x.dmg), dm = Math.max(0, raw - myArmour(c, st));
  x.hits++; f.last = `${x.n} rolls ${tot}: a hit for ${raw}${myArmour(c, st) ? `, less ${myArmour(c, st)} for armor` : ''}: you lose ${dm}.`;
  if(st.poison === 'snake'){ f.last += ' The Snake\u2019s bite is deadly.'; return poisonDeath(c, st); }
  if(st.poison === 'vampire'){ x.row = num(x.row) + 1; if(x.row >= 2){ f.last += ' A second bite in a row: the poison kills you.'; return poisonDeath(c, st); } }
  hurtMe(c, st, dm, x); if(x.bp && dm > 0) F(c).bloodp = 1;
  if(st.poison === 'spider' && x.hits % 3 === 0 && num(c.lp) > 0){ f.venom = true; } }
function poisonDeath(c, st){ const f = c.g.fight; if(has(c, 'Antidote Spell scroll')){ f.antidote = true; return; } c.lp = 0; }
function hurtMe(c, st, dm, x, magic){ chgLP(c, -dm, {why:x.n}); if(magic) F(c).magicHurt = num(F(c).magicHurt) + dm; }
function afterFoe(c, st){ const f = c.g.fight; say(c, f.last); f.queue.shift();
  if(num(c.lp) <= 0) return fightEnd(c, st, false);
  if(st.lossTo && num(f.lp0me) - num(c.lp) >= st.lossTo) return fightEnd(c, st, 'ko');
  if(num(c.lp) <= 5 && rul(c, 'rKO') === 'a' && !st.noKO){ say(c, 'You fall unconscious.'); return fightEnd(c, st, 'ko'); }
  nextTurn(c, st); }
function fightEnd(c, st, won){ const f = c.g.fight; c.g.fight = null; c.g.q.shift();
  if(won){ for(const x of f.list) if(x.id) { const K = P(c).killed = P(c).killed || {}; K[x.id] = 1; }
    if(!f.friendly || rul(c, 'rFRexp') === 'b') addExp(c, st.exp || 1, f.friendly ? 'as if you had won the fight' : 'a fight won'); markK(c, 'fight');
    const s = clone(st.win || []); markWait(s); c.g.q.unshift(...s); return run(c); }
  if(won === 'ko' && st.ko){ const s = clone(st.ko); markWait(s); c.g.q.unshift(...s); return run(c); }
  if(won === 'ko' && st.lose){ const s = clone(st.lose); markWait(s); c.g.q.unshift(...s); return run(c); }
  die(c, won === 'ko' ? 'Knocked out, you are at your foe\u2019s mercy, and it has none.' : 'You are killed.'); }

/* Friendly Reaction: one die for the foe, one die three times for you; Bribery: two dice, 8 or more */
function frView(c, st){ return `${L(esc(st.q || 'Test for a Friendly Reaction'), rul(c, 'rFR') === 'a' ? 'One die for your foe, then one die three times for you: if any of your throws is lower than his, he is Friendly.' : 'One die for your foe, then one die three times for you: if your three throws added together are lower than his, he is Friendly.')}${diceBtn('qfrroll', 'Roll for the Friendly Reaction', 4, null, 'One die for your foe and three for you')}`; }
function frRoll(c){ const d = roll(4), foe = d[0], me = d.slice(1), ok = rul(c, 'rFR') === 'a' ? me.some(v => v < foe) : sum(me) < foe;
  rec('Friendly Reaction', d, 6, 0, ''); say(c, `Your foe throws ${foe}; you throw ${me.join(', ')}: ${ok ? 'a Friendly Reaction' : 'no Friendly Reaction'}.`); return ok; }

/* ---------- views ---------- */
function stepView(c){
  const g = c.g, st = g.q[0];
  if(g.over){ return `<p class="gover ${g.over === 'win' ? 'won' : ''}">${esc(g.log[0] || '')}</p>${g.over !== 'win' ? recap(c) : ''}<div class="acts">${g.over !== 'win' ? '<button class="go big" data-a="qagain">Start again</button>' : ''}<button data-a="qquit">Leave the guide</button></div>`; }
  if(!st) return '<p class="hint">Nothing to do here.</p>';
  switch(st.t){
    case 'choose': { const ok = st.o.map((o, i) => [o, i]).filter(([o]) => !o[2] || test(c, o[2]));
      return `${L(esc(st.q || 'What do you do?'), st.sub ? esc(st.sub) : '')}<div class="gopts">${ok.map(([o, i]) => `<button data-a="qchoose" data-v="${i}"><span>${esc(o[0])}</span>${o[3] ? `<b>${esc(o[3])}</b>` : ''}</button>`).join('')}</div>`; }
    case 'goto': return `<div class="gopts"><button data-a="qgoto"><span>${/^d/.test(String(st.to)) ? 'Go to Dreamtime ' + esc(String(st.to).slice(1)) : 'Turn to ' + esc(String(st.to))}</span></button></div>`;
    case 'roll': return rollView(c, st);
    case 'fight': return c.g.fight ? fightView(c, st) : '';
    case 'fr': return frView(c, st);
    case 'bribe': return `${L(`Offer a bribe of ${st.cost} Gold Pieces`, 'Two dice: 8 or more and it is accepted. You lose the money either way.')}${diceBtn('qbrroll', 'Offer the bribe', 2)}`;
    case 'num': return `${L(esc(st.q), st.hint ? esc(st.hint) : '')}<div class="acts"><input type="number" inputmode="numeric" id="qnum" min="${st.min||0}" max="${st.max||999}" style="max-width:9em"><button class="go big" data-a="qnum">${esc(st.btn || 'OK')}</button></div>`;
    case 'secret': return `${L(esc(st.q), 'If you have worked it out, enter the number of the Section it gives.')}<div class="acts"><input type="number" inputmode="numeric" id="qsecret" style="max-width:9em"><button class="go big" data-a="qsecret">Turn there</button><button data-a="qsecretno">Leave it</button></div>`;
    case 'poem': return `${L(esc(st.q || 'Write your poem'), 'Every second line should rhyme with the one before. The Fiend pays a Gold Piece for every line.')}<div class="acts" style="display:block"><textarea id="qpoem" rows="8" style="width:100%;font:inherit" aria-label="Your poem">${esc(F(c).poem || '')}</textarea></div><div class="acts"><button class="go big" data-a="qpoem">Hand the Fiend your poem</button></div>`;
    case 'pick': return `${L(esc(st.q || 'Choose'))}<div class="gopts">${st.o.map((x, i) => `<button data-a="qpick" data-v="${i}"><span>${esc(x[0])}</span></button>`).join('')}</div>`;
  }
  return '';
}
const SNAPS = 6;
function snapTake(c, id){ const g = c.g; if(!g) return; const Ls = g.snaps || [];
  if(Ls.length && Ls[Ls.length-1].sec === String(id) && Ls[Ls.length-1].n === (c.path||[]).length) return;
  const d = JSON.stringify(c, (k, v) => (k === 'maps' || k === 'snaps') ? undefined : v);
  Ls.push({sec:String(id), n:(c.path||[]).length, d}); g.snaps = Ls.slice(-SNAPS); }
function snapBack(c, i){ const g = c.g, Ls = (g && g.snaps) || [], x = Ls[num(i)]; if(!x) return false; const keep = Ls.slice(0, num(i)), maps = c.maps, pp = c.pp, d = JSON.parse(x.d);
  for(const k of Object.keys(c)) if(k !== 'maps') delete c[k]; Object.assign(c, d); c.maps = maps; c.g.snaps = keep; say(c, `You go back to section ${x.sec} and try again.`); enter(c, x.sec); return true; }
function recap(c){ const g = c.g, Ls = (g.snaps || []).map((x, i) => Object.assign({i}, x)).reverse(), ev = g.log.slice(0, 10).reverse();
  return `<div class="grecap"><h4>How it happened</h4><ol class="glast">${ev.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
  ${Ls.length ? `<h4>Go back and try again</h4><p class="hint">Back to where you stood as you arrived; the dice fall afresh.</p><div class="gopts">${Ls.map((x, j) => `<button data-a="qrewind" data-v="${x.i}"><span>${j === 0 ? 'Try section ' + esc(x.sec) + ' again' : 'Back to section ' + esc(x.sec)}</span></button>`).join('')}</div>` : ''}</div>`; }
function rulingsPanel(c){ const R = (book(c) || B()[keyFor(c)] || {}).rulings || []; if(!R.length) return ''; const cur = (F(c).rul || {});
  return `<details class="grules"><summary>Rulings (${R.length}): where the book can be read two ways</summary>${R.map(r => { const v = cur[r.k] || 'a'; return `<div class="grule"><p class="gq" style="font-size:16px">${esc(r.q)}</p>${r.why ? `<p class="hint">${esc(r.why)}</p>` : ''}<div class="chips">${['a','b'].map(o => `<button class="chip${v === o ? ' on' : ''}" data-a="qrule" data-v="${r.k}:${o}" aria-pressed="${v === o}">${esc(r[o])}</button>`).join('')}</div></div>`; }).join('')}</details>`; }
const busy = c => !c.g || c.g.over || c.g.fight || (c.g.q[0] && !['choose','goto'].includes(c.g.q[0].t)) || /^d/.test(String(c.g.sec));
function sheet(c){ const fi = c.g && c.g.fight;
  const rows = [['LIFE POINTS', `${num(c.lp)} of ${cap(c)}${num(c.buf) ? ` (and ${num(c.buf)} from the Lady's draught)` : ''}`], ['EXPERIENCE', `${num(c.exp)}${num(c.perm) ? ` · ${num(c.perm)} PERMANENT LIFE POINTS` : ''}`], ['Gold Pieces', num(c.gold)],
    ['Lightning Bolts', num(c.ff)], ['Fireballs', num(c.fb)], ['Healing Potion doses', num(c.pot)], ['Salve', `${num(c.salve)} applications`], ['Equipment', inv(c).map(esc).join(', ') || 'nothing']];
  if(num(c.glob)) rows.push(['Globule wand', `${num(c.glob)} globules`]);
  if(num(F(c).headache) > 0) rows.push(['Headache', `you need 8 to hit for ${F(c).headache} more Sections`]);
  if(P(c).halfZombie) rows.push(['Half a Zombie', 'you never get the first strike']);
  const acts = [];
  if(c.g && !c.g.over && (!busy(c) || fi)){
    if(num(c.pot) > 0 && num(c.lp) < cap(c)) acts.push(`<button data-a="qpot">Drink a dose of Healing Potion (two dice)</button>`);
    if(num(c.salve) > 0 && num(c.lp) < cap(c)) acts.push(`<button data-a="qsalve">Use the salve (+3)</button>`);
    if(has(c, 'Healing Spell scroll') && num(c.lp) < cap(c)) acts.push(`<button data-a="qheal">Read the Healing Spell</button>`);
    if(has(c, 'magic ring') && !F(c).ringUsed) acts.push(`<button data-a="qring" data-v="r">Wear the ring on your right hand (+1 Lightning Bolt)</button><button data-a="qring" data-v="l">Wear the ring on your left hand (+25 LIFE POINTS)</button>`);
    if(!fi && canSleep(c)){ acts.push(`<button data-a="qsleep">Sleep (one die: 5 or 6 to rest safely)</button>`);
      if(has(c, 'Teleportation Spell scroll')) acts.push(`<button data-a="qtele">Read the Teleportation Spell</button>`); }
  }
  return `<details class="gstat"${c.g && c.g.sec === 'start' ? ' open' : ''}><summary>Your Quest Journal</summary><div class="gsum">${rows.map(([k, v]) => `<div class="crow"><span class="ck">${esc(k)}</span><span class="cv">${v}</span></div>`).join('')}</div>${acts.length ? `<div class="acts">${acts.join('')}</div>` : ''}</details>`; }
/* you may sleep when the book is waiting on a choice, and not while you are already in the Dreamtime */
const canSleep = c => !!(c.g && !c.g.over && !c.g.fight && !F(c).sleptAt && c.g.q[0] && c.g.q[0].t === 'choose' && c.g.sec !== 'start');
function setupView(c, key){ const bk = B()[key];
  if(!c.gqReady || c.gqFor !== key) return `${L('Pip\u2019s LIFE POINTS', 'Two dice times four, the best of three tries. Merlin gives you the rest of your equipment in the story.')}<div class="acts"><button class="go big" data-a="qnew">Roll Pip\u2019s LIFE POINTS</button></div>`;
  return `${L(`LIFE POINTS: ${num(c.lpS)}`, `Your three tries: ${(c.lpTries || []).join(', ')}; the best is kept.${num(c.perm) ? ` Your ${num(c.perm)} PERMANENT LIFE POINTS are added.` : ''}`)}<div class="acts"><button class="go big" data-a="qstart">Begin the adventure</button></div>`; }
function card(c){
  const key = c.g ? c.g.book : keyFor(c), bk = B()[key]; if(!bk) return '';
  const map = api.mapView ? api.mapView(c, key) : '';
  if(!c.g) return `<section class="pn guide"><h2>Guided play</h2>${api.cover ? api.cover(key) : ''}${setupView(c, key)}${map}${rulingsPanel(c)}</section>`;
  const g = c.g, ss = g.sec === 'start' ? 'Before you begin' : /^d/.test(String(g.sec)) ? 'Dreamtime ' + esc(String(g.sec).slice(1)) : 'Section ' + esc(String(g.sec));
  return `<section class="pn guide"><div class="ghd"><h2>${ss}</h2><span class="ghl">${Object.keys(((c.maps||{})[g.book]||{n:{}}).n).length > 1 ? '<button class="link" data-a="gtomap">Map</button>' : ''}${api.pdfOpen && api.pdfOpen() ? '' : '<button class="link" data-a="gpage">Show your book</button>'}</span></div>
  ${g.sec === 'start' && api.cover ? api.cover(key) : ''}<div class="gstep">${stepView(c)}</div>${api.lastRoll ? api.lastRoll() : ''}
  ${g.log.length ? `<ol class="grecent">${g.log.slice(0, 3).map(l => `<li>${esc(l)}</li>`).join('')}</ol>` : ''}
  ${sheet(c)}${map}${rulingsPanel(c)}
  <details class="glog"><summary>What happened (${g.log.length})</summary><ol>${g.log.slice().reverse().map(l => `<li>${esc(l)}</li>`).join('')}</ol></details></section>`;
}

/* ---------- actions ---------- */
const cur = c => c.g && c.g.q[0];
const nxt = (c, steps) => { c.g.q.shift(); const s = clone(steps || []); markWait(s); c.g.q.unshift(...s); run(c); };
function rollLP(c){ const tries = [0, 1, 2].map(() => sum(roll(2)) * 4); c.lpTries = tries; c.lpS = Math.max(...tries); c.lp = c.lpS + num(c.perm); }
const Acts = {
  qnew(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g) return; rollLP(c); c.gqReady = true; c.gqFor = key; c.exp = num(c.exp); kit(c, bk); if(!c.name || c.name === 'New hero') c.name = 'Pip'; },
  qstart(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g || !c.gqReady) return; start(c, key); },
  qchoose(c, i){ const st = cur(c); if(!st || st.t !== 'choose') return; const o = st.o[num(i)]; if(!o || (o[2] && !test(c, o[2]))) return; nxt(c, o[1]); },
  qgoto(c){ const st = cur(c); if(!st || st.t !== 'goto') return; st.go = 1; run(c); },
  qroll(c){ rollDo(c); },
  qluck(c, v){ if(!c.g || !c.g.rr) return; const st0 = c.g.q[0] || {}; if(num(v) < 0 && c.g.rr.v + num(v) < num(st0.n || 2)) return; const r = c.g.rr.v + num(v); if(num(v)) say(c, `The Luckstone makes it ${r}.`); rollApply(c, r); },
  qpick(c, i){ const st = cur(c); if(!st || st.t !== 'pick') return; const x = st.o[num(i)]; if(!x) return; nxt(c, x[1]); },
  qnum(c){ const st = cur(c); if(!st || st.t !== 'num') return; const el = typeof document !== 'undefined' && document.getElementById('qnum'); const raw = el ? el.value : c._num, v = num(raw); if(raw === '' || raw == null || v < num(st.min) || (st.max && v > st.max)) return; F(c)[st.k] = v; nxt(c, []); },
  qsecret(c){ const st = cur(c); if(!st || st.t !== 'secret') return; const el = typeof document !== 'undefined' && document.getElementById('qsecret'); const v = String(num(el ? el.value : c._num));
    if(v === String(st.to)){ addExp(c, 1, 'a puzzle solved'); nxt(c, [{t:'goto', to:String(st.to)}]); } else say(c, 'Nothing happens. That is not it.'); },
  qsecretno(c){ const st = cur(c); if(!st || st.t !== 'secret') return; nxt(c, st.no || []); },
  qpoem(c){ const st = cur(c); if(!st || st.t !== 'poem') return; const el = typeof document !== 'undefined' && document.getElementById('qpoem'); const t = el ? el.value : (c._poem || '');
    const n = t.split('\n').filter(x => x.trim()).length; if(!n) return; F(c).poem = t; F(c).poemLines = n; nxt(c, []); },
  qfightgo(c){ const st = cur(c), f = c.g && c.g.fight; if(!st || st.t !== 'fight' || !f || f.ph !== 'pre') return; startBlows(c, st); },
  qfr(c){ const st = cur(c), f = c.g && c.g.fight; if(!st || st.t !== 'fight' || !f || f.ph !== 'pre' || st.fr === false) return; const ok = frRoll(c);
    if(ok){ f.friendly = true; return fightEnd(c, st, true); } f.last = 'No Friendly Reaction: you must fight.'; startBlows(c, st); },
  qbribe(c){ const st = cur(c), f = c.g && c.g.fight; if(!st || st.t !== 'fight' || !f || f.ph !== 'pre' || !st.bribe) return; const bc = [0, 100, 500, 1000, 10000][st.bribe] * (st.bribeEach ? f.list.length : 1); if(num(c.gold) + num(c.gems) < bc) return;
    const d = roll(2), ok = sum(d) >= 8; rec('Bribery', d, 6, 0, '8 or more is accepted'); const fromG = Math.min(num(c.gold), bc); c.gold -= fromG; c.gems = num(c.gems) - (bc - fromG); say(c, `You offer ${bc} Gold Pieces and roll ${sum(d)}: ${ok ? 'the bribe is accepted' : 'the bribe is refused'}.`);
    if(ok){ f.friendly = true; return fightEnd(c, st, true); } f.last = 'The bribe is refused: you must fight.'; startBlows(c, st); },
  qinit(c){ const st = cur(c), f = c.g && c.g.fight; if(!st || !f || !['roll','die1'].includes(f.ph)) return;
    if(f.ph === 'die1'){ const d = roll(1); rec('First strike', d, 6, 0, ''); f.order = d[0] > 1 ? 'you' : 'foe'; say(c, `You roll ${d[0]}: ${f.order === 'you' ? 'you' : 'your foe'} strike${f.order === 'you' ? '' : 's'} first.`); }
    else { let a, b; do { const d = roll(2); a = d[0]; b = d[1]; rec('First strike', d, 6, 0, 'you, then your foe'); } while(a === b); f.order = a > b ? 'you' : 'foe'; say(c, `You roll ${a}, your foe ${b}: ${f.order === 'you' ? 'you strike' : 'your foe strikes'} first.`); }
    buildRound(c, st, true); },
  qaim(c){ F(c).aim = !F(c).aim; },
  qtgt(c, i){ const f = c.g && c.g.fight; if(f) f.tgt = num(i); },
  qwpn(c, v){ if(['ej','dagger','fist'].includes(v)) F(c).wpn = v; },
  qatk(c){ const st = cur(c), f = c.g && c.g.fight; if(!st || !f || f.queue[0] !== 'you') return; const x = target(c); if(!x) return; const d = roll(2); rec('Your strike', d, 6, 0, `${myNeed(c, st)} or more hits`);
    if(luck(c) && !f.luckAsk){ const need = myNeed(c, st), tot = sum(d); f.luckDice = d; f.luckAsk = true; f.last = `You roll ${tot}${tot < need ? ` (a miss: ${need} needed)` : ''}.`; return; }
    strikeAt(c, st, x, d); afterYou(c, st); },
  qfluck(c, v){ const st = cur(c), f = c.g && c.g.fight; if(!f || !f.luckAsk) return; f.luckAsk = false; const x = target(c); strikeAt(c, st, x, f.luckDice, num(v)); if(num(v)) f.last = 'The Luckstone adds 3. ' + f.last; afterYou(c, st); },
  qff(c){ const st = cur(c), f = c.g && c.g.fight; if(!f || f.queue[0] !== 'you' || num(c.ff) < 1) return; const x = target(c); c.ff--; if(x.kill){ x.dead = true; } else x.lp = Math.max(0, x.lp - 10); f.last = `"Firefinger!" A Lightning Bolt hits ${x.n} for 10 (${c.ff} bolts left).`; afterYou(c, st); },
  qfb(c){ const st = cur(c), f = c.g && c.g.fight; if(!f || f.queue[0] !== 'you' || num(c.fb) < 1) return; const x = target(c), d = roll(2); c.fb--; rec('Fireball Away!', d, 6, 0, '6 or more hits');
    if(sum(d) >= 6){ if(x.kill) x.dead = true; else x.lp = Math.max(0, x.lp - 75); f.last = `"Fireball Away!" You roll ${sum(d)}: it hits ${x.n} for 75.`; } else f.last = `"Fireball Away!" You roll ${sum(d)}: it misses, wasted.`; afterYou(c, st); },
  qspell(c, v){ const st = cur(c), f = c.g && c.g.fight; if(!f || f.queue[0] !== 'you') return; const x = target(c);
    if(v === 'death' && has(c, 'Death Spell scroll')){ const d = roll(2); rec('The Death Spell', d, 6, 0, 'a double 1, 3 or 6 rebounds'); inv(c).splice(inv(c).indexOf('Death Spell scroll'), 1);
      if(d[0] === d[1] && [1, 3, 6].includes(d[0])){ say(c, `The Death Spell (${d.join(' and ')}) rebounds on you.`); c.g.fight = null; return die(c); } x.dead = true; x.lp = 0; f.last = `The Death Spell (${d.join(' and ')}) kills ${x.n}.`; return afterYou(c, st); }
    if(v === 'hyp' && has(c, 'Hypnotism Spell scroll')){ const d = roll(2); rec('The Hypnotism Spell', d, 6, 0, '5 or more works'); inv(c).splice(inv(c).indexOf('Hypnotism Spell scroll'), 1);
      if(sum(d) >= 5){ x.dead = true; f.last = `The Hypnotism Spell (${sum(d)}): ${x.n} falls into a trance.`; } else f.last = `The Hypnotism Spell (${sum(d)}) has no effect.`; return afterYou(c, st); } },
  qglob(c){ const st = cur(c), f = c.g && c.g.fight; if(!f || f.queue[0] !== 'you' || num(c.glob) < 1) return; const x = target(c), d = roll(2); c.glob--; rec('A globule', d, 6, 0, `${myNeed(c, st)} or more hits`);
    if(sum(d) >= myNeed(c, st)){ x.held = 4; f.queue.shift(); f.queue.unshift('you', 'you', 'you', 'you'); f.last = `"Silly thing!" The globule holds ${x.n} fast: four strikes for you.`; say(c, f.last); return; } f.last = `"Silly thing!" The globule misses (${sum(d)}).`; afterYou(c, st); },
  qduck(c){ const st = cur(c), f = c.g && c.g.fight; if(!f || !has(c, 'magic duck') || F(c).duck) return; F(c).duck = true; inv(c).splice(inv(c).findIndex(x => nk(x) === 'magicduck'), 1);
    const back = num(F(c).magicHurt); if(back){ chgLP(c, back, {why:'the magic duck repairs the magical damage'}); F(c).magicHurt = 0; } for(const x of f.list){ if(x.invis){ x.invis = false; } }
    if(rul(c, 'rDuck') === 'b'){ say(c, '"Magic duck, come to my aid!" The magic here is switched off and you go on unharmed (section 119).'); c.g.fight = null; c.g.q.shift(); const w = clone(st.win || []); markWait(w); c.g.q.unshift(...w); return run(c); }
    if(st.you && st.you.hit && st.magic) st.you.hit = 0; f.last = '"Magic duck, come to my aid!" All the magic here is switched off (section 119).'; say(c, f.last); },
  qdef(c){ const st = cur(c), f = c.g && c.g.fight; if(!st || !f) return; const t = f.queue[0]; if(!t || t === 'you') return; const x = f.list[+String(t).split(':')[1]]; const d = roll(2); rec(`${x.n} strikes`, d, 6, 0, `${x.hit} or more hits you`);
    foeStrike(c, st, x, d);
    if(f.antidote){ f.antidote = false; inv(c).splice(inv(c).indexOf('Antidote Spell scroll'), 1); f.last += ' Your Antidote Spell saves you.'; }
    if(f.venom){ f.venom = false; const v = roll(2); rec('Spider venom', v, 6, 0, '6 or more and you live'); if(sum(v) < 6){ if(has(c, 'Antidote Spell scroll')){ inv(c).splice(inv(c).indexOf('Antidote Spell scroll'), 1); f.last += ` The venom (${sum(v)}) would kill you, but your Antidote Spell saves you.`; } else { f.last += ` The venom (${sum(v)}) kills you.`; c.lp = 0; } } else f.last += ` You throw off the venom (${sum(v)}).`; }
    afterFoe(c, st); },
  qflee(c){ const st = cur(c); if(!st || st.t !== 'fight' || !st.flee) return; c.g.fight = null; nxt(c, st.flee[1]); },
  qfrroll(c){ const st = cur(c); if(!st || st.t !== 'fr') return; const ok = frRoll(c); nxt(c, ok ? st.y : st.n); },
  qbrroll(c){ const st = cur(c); if(!st || st.t !== 'bribe') return; const d = roll(2), ok = sum(d) >= 8; rec('Bribery', d, 6, 0, '8 or more'); c.gold = Math.max(0, num(c.gold) - st.cost); say(c, `Bribe: ${sum(d)}, ${ok ? 'accepted' : 'refused'}.`); nxt(c, ok ? st.y : st.n); },
  qpot(c){ if(!c.g || c.g.over || num(c.pot) < 1) return; const d = roll(2); rec('Healing Potion', d, 6, 0, ''); c.pot--; chgLP(c, sum(d), {why:'a dose of Healing Potion'}); },
  qsalve(c){ if(!c.g || c.g.over || num(c.salve) < 1) return; c.salve--; chgLP(c, 3, {why:'the salve'}); },
  qheal(c){ if(!has(c, 'Healing Spell scroll')) return; inv(c).splice(inv(c).indexOf('Healing Spell scroll'), 1); chgLP(c, cap(c) - num(c.lp), {why:'the Healing Spell'}); },
  qring(c, v){ if(!has(c, 'magic ring') || F(c).ringUsed) return; F(c).ringUsed = true; if(v === 'r'){ c.ff = num(c.ff) + 1; say(c, 'On your right hand, the ring gives you one more Lightning Bolt.'); } else chgLP(c, 25, {why:'the ring on your left hand', over:true}); },
  qsleep(c){ if(!c.g || busy(c) || !canSleep(c)) return; const bk = book(c), d = roll(1); rec('Sleep', d, 6, 0, '5 or 6 to rest safely');
    if(d[0] >= 5){ say(c, `You roll ${d[0]}: a safe sleep.`); c.g.q.unshift({t:'roll', q:'A safe sleep: two dice of LIFE POINTS back', n:2, heal:true, why:'a safe sleep', luck:false}); return; }
    say(c, `You roll ${d[0]}: you are headed for the Dreamtime.`); F(c).sleptAt = c.g.sec; F(c).dreamQ = clone(c.g.q); c.g.q = [{t:'roll', q:'Enter the Dreamtime: two dice', n:2, luck:false, tbl:[[2, 12, [{t:'fn', f:'dreamGo'}]]]}]; },
  qtele(c){ if(!has(c, 'Teleportation Spell scroll') || !c.g || c.g.over) return; inv(c).splice(inv(c).indexOf('Teleportation Spell scroll'), 1); const bk = book(c); say(c, 'The Teleportation Spell takes you back to the start of the adventure, alive, with all you carry.'); c.g.q = []; enter(c, bk.restart || 'forest'); },
  qrule(c, v){ const [k, o] = String(v).split(':'); const R = (book(c) || B()[keyFor(c)] || {}).rulings || []; if(!R.some(r => r.k === k) || !['a','b'].includes(o)) return; const f = F(c); f.rul = f.rul || {}; f.rul[k] = o; if(c.g) say(c, `Ruling: ${R.find(r => r.k === k)[o]}.`); },
  qrewind(c, i){ if(!c.g || !c.g.over) return; snapBack(c, i); },
  qagain(c){ c.g = null; c.gqReady = false; },
  qquit(c){ c.g = null; }
};
return {card, A:Acts, keyFor, start, enter, run, test, stepView, rollLP, kit,
  label:c => ({l:c.g ? c.g.sec : '', n:'', wm:false}),
  pageFor:(c, np) => { const key = c.g ? c.g.book : keyFor(c), bk = B()[key]; if(!bk || !bk.pdfPage) return 1; return bk.pdfPage(c.g ? c.g.sec : 'start', np); }};
};
