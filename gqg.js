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
const say = (c, t) => { if(t == null || t === '') return; c.g.log.unshift(t); c.g.log = c.g.log.slice(0, 80); };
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
function kit(c, bk, full){ const K = full ? bk.kit : bk.kit0 || bk.kit; c.inv = (K.inv || []).slice(); c.gold = 0; c.ff = num(K.ff); c.fb = num(K.fb); c.pot = num(K.pot); c.salve = num(K.salve); c.buf = 0; c.glob = 0;  c.sp = 0; c.lolly = 0; if(bk.spells){ c.spl = {}; for(const z of bk.spells) c.spl[z.k] = z.max || 3; } }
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
  if(bk.onEnter && !/^d/.test(id) && id !== 'start'){ const ex = bk.onEnter(c, id, H); if(ex && ex.length) pre.push(...ex); }
  markWait(steps); c.g.q = [...pre, ...steps]; run(c);
}
function finish(c, kind, why){
  const bk = book(c); c.g.over = kind; c.g.q = []; c.g.fight = null;
  c.done = c.done || {}; c.done[c.g.book] = kind;
  /* what Pip takes on into the next book */
  if(kind === 'win') c.gqCarry = {from:c.g.book, inv:clone(inv(c)), ff:num(c.ff), fb:num(c.fb), perm:num(c.perm), exp:num(c.exp), glob:num(c.glob), gold:num(c.gold), gems:num(c.gems), lpS:num(c.lpS)};
  const Lb = api.lib(), lid = bk.id; Lb[lid] = Lb[lid] || {}; Lb[lid].own = true; Lb[lid].st = kind === 'win' ? 'done' : 'dead';
  if(kind === 'dead'){ mark(c, 'died here'); markK(c, 'dead'); }
  say(c, why || (kind === 'dead' ? 'You are dead.' : 'Your adventure ends here.'));
}
function die(c, why){ const bk = book(c); if(bk.onDeath && !c.g.noRes){ const r = bk.onDeath(c, why, H); if(r) return r; } if(why) say(c, why); markK(c, 'dead'); c.g.q = []; c.g.fight = null; return enter(c, bk.death || '14'); }
const WAITS = ['choose','roll','fight','num','pick','fr','bribe','secret','poem','lose','luck','cast','shop','tele'];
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
/* a book may sell weapons and armour (bk.weapons {name: extra damage}, bk.armour {name: points taken off}) */
const WPN = c => (book(c) || {}).weapons || null;
const wpnOf = c => { const W = F(c).wpn || 'ej', T = WPN(c);
  if(T){ const st = c.g && c.g.q[0], only = st && st.t === 'fight' && (st.you || {}).only; if(only) return has(c, 'Excalibur Junior') ? 'ej' : 'fist';
    if(W === 'ej') return has(c, 'Excalibur Junior') ? 'ej' : (Object.keys(T).find(k => has(c, k)) || 'fist'); if(W === 'fist') return 'fist'; return T[W] != null && has(c, W) ? W : (has(c, 'Excalibur Junior') ? 'ej' : 'fist'); }
  return W === 'ej' && !has(c, 'Excalibur Junior') ? (has(c, 'Dagger') ? 'dagger' : 'fist') : W === 'dagger' && !has(c, 'Dagger') ? 'fist' : W; };
const wpnList = c => { const T = WPN(c), L_ = []; if(has(c, 'Excalibur Junior')) L_.push(['ej', 'Excalibur Junior']);
  if(T){ for(const k of Object.keys(T)) if(has(c, k)) L_.push([k, `${k} (+${T[k]})`]); }
  else if(has(c, 'Dagger')) L_.push(['dagger', 'the dagger']);
  L_.push(['fist', 'your fists']); return L_; };
const armOf = c => { const T = (book(c) || {}).armour; if(!T) return 0; return Math.max(0, ...Object.keys(T).filter(k => has(c, k)).map(k => T[k])); };
/* spells (bk.spells): each may be thrown three times; a throw costs LIFE POINTS and works on 7 or more */
const SPL = c => (book(c) || {}).spells || null;
const spLeft = (c, k) => num((c.spl || {})[k]);
const myNeed = (c, st) => { const W = wpnOf(c), base = num((st.you || {}).hit) || (W === 'ej' && !(st.you || {}).noWeapons ? 4 : rul(c, 'rHit') === 'b' ? 7 : 6);
  const bk_ = book(c), b2 = bk_ && bk_.needAdj ? bk_.needAdj(c, st, base) : base;
  return Math.max(b2, num(F(c).headache) > 0 ? 8 : 0); };
const myBonus = (c, st, x) => { if((st.you || {}).noWeapons) return num((st.you || {}).dmg); const W = wpnOf(c), T = WPN(c);
  return (W === 'ej' ? 5 + (x && x.dragon && P(c).ejDragon ? 10 : 0) : W === 'dagger' && !T ? 2 : T && T[W] != null ? T[W] : 0) + num((st.you || {}).dmg); };
const myArmour = (c, st) => { const y = st.you || {}, f = c.g && c.g.fight, pan = (f && f.panic ? 4 : 0) + (f && f.armX ? num(f.armX) : 0); if(y.noArmour) return num(y.arm) + pan; return (has(c, 'Dragonskin jacket') ? 4 : 0) + armOf(c) + num(y.arm) + pan; };
function initFight(c, st){
  const list = st.foes.map((x, i) => Object.assign({lp0:x.lp, i, hit:x.hit || (rul(c, 'rHit') === 'b' ? 7 : 6), dmg:0, arm:0, hits:0, row:0}, clone(x)));
  /* foes killed on an earlier journey are only ghosts now */
  const bkI = book(c); if(bkI && bkI.repeatHalf){ for(const x of list) if(x.id && (P(c).killed || {})[x.id]){ x.lp = Math.ceil(x.lp / 2); x.lp0 = x.lp; x.again = true; } }
  const LK = F(c).lifeKilled || {}, ghosts = bkI && bkI.repeatHalf ? (bkI.lifeDead ? list.filter(x => x.id && LK[x.id]) : []) : list.filter(x => x.id && (P(c).killed || {})[x.id]);
  if(bkI && bkI.repeatHalf && bkI.lifeDead) for(const x of list) if(x.id && LK[x.id]){ x.lp = 0; x.dead = true; }
  if(ghosts.length === list.length && list.length){ say(c, bkI && bkI.ghostMsg ? bkI.ghostMsg(list) : `${list.map(x => x.n).join(', ')}: only harmless ghosts now, since you killed ${list.length > 1 ? 'them' : 'it'} before.`); c.g.q.shift(); const s = clone(st.ghost || st.win || []); markWait(s); c.g.q.unshift(...s); return false; }
  const FL = F(c).flp || {}; for(const x of list) if(x.keep && FL[x.keep] != null) x.lp = FL[x.keep];
  c.g.fight = {list, ph:'pre', rnd:0, last:null, queue:[], strikes:0, lp0me:num(c.lp), row:0};
  const bkS = book(c); if(bkS && bkS.fightStart) bkS.fightStart(c, st, c.g.fight, H);
  if(st.fr === false && !st.bribe) startBlows(c, st);
  return true; }
function startBlows(c, st){ const f = c.g.fight; f.ph = 'order';
  let first = st.first || ((book(c) || {}).firstDefault) || 'you'; if(/^f:/.test(first)){ const k = first.slice(2); first = F(c)[k] ? 'foe' : 'you'; delete F(c)[k]; }
  { const bkF = book(c); if(bkF && bkF.firstStrike){ const r = bkF.firstStrike(c, st, f, H); if(r) first = r; } }
  if(P(c).halfZombie && first !== 'foe') { first = 'foe'; say(c, 'Being half a Zombie, you never get the first strike.'); }
  if(first === 'you'){ f.order = 'you'; buildRound(c, st, true); }
  else if(first === 'foe'){ f.order = 'foe'; buildRound(c, st, true); }
  else f.ph = first; }
function buildRound(c, st, firstRound){ const f = c.g.fight, alive = f.list.filter(x => x.lp > 0 || (x.kill && !x.dead)).map(x => x.i); const q = [];
  if(st.rounds && f.rnd >= st.rounds.n && live(f).length){ say(c, st.rounds.why || `${st.rounds.n} rounds are gone.`); return breakOff(c, st, st.rounds.then); }
  if(st.seq === 'zombie'){ q.push('you', 'you'); alive.forEach(i => q.push('foe:' + i)); }
  else if(f.order === 'foe' && firstRound){ alive.forEach(i => q.push('foe:' + i)); q.push('you'); }
  else { q.push('you'); alive.forEach(i => q.push('foe:' + i)); }
  if(f.order === 'foe' && firstRound && st.seq !== 'zombie') f.order = 'you';
  if(firstRound && st.free){ const n = num(F(c)[st.free]); for(let i = 1; i < n; i++) q.unshift('you'); if(n > 1) say(c, `You strike ${n} times before they can strike back.`); }
  if(f.pir){ for(let i = q.length - 1; i >= 0; i--) if(q[i] === 'you') q.splice(i, 0, 'you'); }
  const bkR = book(c); if(bkR && bkR.roundAdj) bkR.roundAdj(c, st, f, q, H);
  f.queue = q; f.ph = 'go'; f.rnd++; nextTurn(c, st); }
/* a fight the book breaks off (three bites in a row, the air runs out): the foe's LIFE POINTS are kept for when it goes on */
function breakOff(c, st, steps){ const f = c.g.fight; for(const x of f.list) if(x.keep){ const FL = F(c).flp = F(c).flp || {}; FL[x.keep] = x.lp; } c.g.fight = null; c.g.q.shift(); const s2 = clone(Array.isArray(steps) ? steps : [{t:'goto', to:String(steps)}]); markWait(s2); c.g.q.unshift(...s2); return run(c); }
function nextTurn(c, st){ const f = c.g.fight; if(!live(f).length) return fightEnd(c, st, true);
  while(f.queue.length){ const t = f.queue[0]; if(t === 'you' || /^ally/.test(t)) return; const x = f.list[+t.split(':')[1]]; if(x && !x.dead && (x.lp > 0 || x.kill) && !x.held) return; if(x && x.held){ x.held--; f.last = x.laugh ? `${x.n} is helpless with laughter.` : `${x.n} is stuck fast in the globule.`; if(!x.held) x.laugh = false; } f.queue.shift(); }
  buildRound(c, st, false); }
const live = f => f.list.filter(x => !x.dead && (x.kill ? true : x.lp > (x.koAt != null ? x.koAt : 5)));
function fightView(c, st){ const f = c.g.fight;
  const bar = (v, mx, cls) => { const p = mx > 0 ? Math.max(0, Math.min(100, Math.round(100 * v / mx))) : 0; return `<span class="bbar ${cls||''}${p<=25?' low':''}"><i style="width:${p}%"></i></span>`; };
  const rows = f.list.map(y => `<div class="bfoe${y.dead || (!y.kill && y.lp <= (y.koAt != null ? y.koAt : 5)) ? ' out' : ''}"><span class="bn">${esc(y.n)} <small>${y.kill ? `only a straight ${y.kill} or more destroys it` : `hits on ${y.hit}${y.dmg ? `, ${sgn(y.dmg)} damage` : ''}${y.arm ? `, armor ${y.arm}` : ''}${y.undead ? `; only ${y.undead} or more harms it` : ''}`}</small></span>${y.kill ? '' : bar(Math.max(0, y.lp), y.lp0)}<span class="bv">${y.kill ? (y.dead ? 'destroyed' : '') : `${Math.max(0, y.lp)}<small>/${y.lp0}</small>`}</span></div>`).join('');
  const need = myNeed(c, st), bonus = myBonus(c, st);
  const card = `<div class="bcard"><div class="bside"><div class="bhead">${f.list.length > 1 ? 'Your foes' : esc(f.list[0].n)}</div>${rows}</div><div class="bvs">vs</div><div class="bside"><div class="bhead">${esc(c.name || 'Pip')}</div><div class="bfoe"><span class="bn">LIFE POINTS <small>you hit on ${need}${bonus ? `, ${sgn(bonus)} damage` : ''}; armor ${myArmour(c, st)}</small></span>${bar(num(c.lp), cap(c), 'you')}<span class="bv">${num(c.lp)}<small>/${cap(c)}</small></span></div>${num(c.buf) ? `<p class="hint">The Lady's draught: ${num(c.buf)} more LIFE POINTS to spend first.</p>` : ''}</div></div>`;
  const last = f.last ? `<p class="hint">${esc(f.last)}</p>` : '';
  const head = `<div class="gfight"><p class="gfoe"><b>Combat</b>${f.rnd ? ` · round ${f.rnd}` : ''}</p>${card}${st.note ? `<p class="hint">${esc(st.note)}</p>` : ''}${last}`;
  if(f.ph === 'pre'){ const bc = st.bribe ? (st.bribeAmt || [0, 100, 500, 1000, 10000][st.bribe]) * (st.bribeEach ? f.list.length : 1) : 0;
    return `${head}<div class="gopts">${st.fr !== false ? `<button data-a="qfr"><span>Test for a Friendly Reaction</span></button>` : ''}${st.bribe ? `<button data-a="qbribe"${num(c.gold) + num(c.gems) >= bc && (!st.bribeNeed || has(c, st.bribeNeed)) ? '' : ' disabled'}><span>Offer a bribe of ${bc} Gold Pieces</span></button>` : ''}<button data-a="qfightgo"><span>Fight</span></button></div></div>`; }
  if(f.ph === 'roll') return `${head}${diceBtn('qinit', 'Who strikes first?', 1, null, 'One die for you, one for your foe: the higher strikes first')}</div>`;
  if(f.ph === 'roll2') return `${head}${diceBtn('qinit', 'Who strikes first?', 4, null, 'Two dice for you, then two for your foe: the higher total strikes first')}</div>`;
  if(f.ph === 'die1') return `${head}${diceBtn('qinit', 'Who strikes first?', 1, null, 'More than 1 and you strike first')}</div>`;
  if(f.ask) return `${head}${diceBtn('qask', f.ask.q, f.ask.n || 2, null, f.ask.hint)}</div>`;
  const t = f.queue[0];
  if(/^ally/.test(String(t))){ const bkA = book(c), A_ = bkA && bkA.allyOf ? bkA.allyOf(c, f, t) : null; if(A_) return `${head}${diceBtn('qally', A_.n + ' strikes', 2, null, `Two dice: ${A_.hit} or more hits`)}</div>`; }
  if(t === 'you'){ const tg = live(f); const tsel = tg.length > 1 ? `<p class="hint">Strike at: ${tg.map(x => `<button class="chip${(f.tgt ?? tg[0].i) === x.i ? ' on' : ''}" data-a="qtgt" data-v="${x.i}" aria-pressed="${(f.tgt ?? tg[0].i) === x.i}">${esc(x.n)}</button>`).join(' ')}</p>` : '';
    const W = wpnOf(c), wsel = (st.you || {}).noWeapons || (st.you || {}).only ? '' : `<p class="hint">Weapon: ${wpnList(c).map(([k, n]) => `<button class="chip${W === k ? ' on' : ''}" data-a="qwpn" data-v="${k}" aria-pressed="${W === k}">${n}</button>`).join(' ')}</p>`;
    const mag = (st.you || {}).noWeapons || (st.you || {}).noMagic ? [] : [num(c.ff) > 0 ? `<button data-a="qff"><span>Firefinger: a Lightning Bolt, 10 damage (${num(c.ff)} left)</span></button>` : '', num(c.fb) > 0 ? `<button data-a="qfb"><span>Fireball Away! (${num(c.fb)} left)</span></button>` : '',
      has(c, 'Death Spell scroll') ? `<button data-a="qspell" data-v="death"><span>Read the Death Spell</span></button>` : '', has(c, 'Hypnotism Spell scroll') ? `<button data-a="qspell" data-v="hyp"><span>Read the Hypnotism Spell</span></button>` : '',
      num(c.glob) > 0 ? `<button data-a="qglob"><span>Fire a globule (${num(c.glob)} left)</span></button>` : '',
      ...(SPL(c) || []).filter(z => z.fight && spLeft(c, z.k) > 0 && !spBlocked(c) && (z.k !== 'invis' || st.invis) && (!z.veg || live(f).some(y => y.veg)) && (!z.ej || wpnOf(c) === 'ej') && !(z.k === 'pir' && f.pir) && !(z.k === 'panic' && f.panic) && !(z.k === 'invis' && f.invis)).map(z => `<button data-a="qcast" data-v="${z.k}"><span>Throw ${esc(z.n)}: ${esc(z.d)} (costs ${z.cost} LIFE POINTS; ${spLeft(c, z.k)} ${spLeft(c, z.k) === 1 ? 'throw' : 'throws'} left)</span></button>`),
      has(c, 'magic lollipop') && num(c.lolly) > 0 && num(c.lp) < cap(c) ? `<button data-a="qlolly"><span>Lick the magic lollipop (${num(c.lolly)} ${num(c.lolly) === 1 ? 'lick' : 'licks'} left)</span></button>` : '', st.magic && has(c, 'magic duck') && !F(c).duck ? `<button data-a="qduck"><span>Call the magic duck</span></button>` : ''].join('');
    const aim = st.aim ? `<p class="hint"><button class="chip${F(c).aim ? ' on' : ''}" data-a="qaim" aria-pressed="${!!F(c).aim}">${esc(st.aim.label)}</button></p>` : '';
    const bkX = book(c), xa = bkX && bkX.fightActs ? bkX.fightActs(c, st, f, H) : [];
    const mag2 = xa.map(([lbl, k]) => `<button data-a="qbkf" data-v="${esc(k)}"><span>${esc(lbl)}</span></button>`).join('');
    return `${head}${tsel}${wsel}${aim}${diceBtn('qatk', 'Your strike', 2, null, `Two dice: ${need} or more hits${luck(c) ? '; your Luckstone can add 3' : ''}`)}${mag || mag2 ? `<div class="gopts">${mag}${mag2}</div>` : ''}${st.flee ? `<div class="gopts"><button data-a="qflee"><span>${esc(st.flee[0])}</span></button></div>` : ''}</div>`; }
  if(f.resAsk) return `${head}${diceBtn('qres', 'Cast the Resurrection Spell', 2, null, '10, 11 or 12 and you rise again with all your LIFE POINTS')}<div class="gopts"><button data-a="qresno"><span>Stay dead</span></button></div></div>`;
  if(f.luckAsk) return `${head}<div class="gopts"><button data-a="qfluck" data-v="3"><span>Use the Luckstone: add 3</span></button><button data-a="qfluck" data-v="0"><span>Keep the roll</span></button></div></div>`;
  const x = f.list[+String(t).split(':')[1]];
  return `${head}${x.auto ? `<div class="gopts"><button data-a="qdef"><span>${esc(x.n)} strikes: ${x.auto} LIFE POINTS</span></button></div>` : diceBtn('qdef', `${x.n} strikes`, 2, null, st.bolts && num(f.bolts ?? st.bolts) > 0 && !F(c).duck ? `A Lightning Bolt: 5 or more and it hits you for 10` : `Two dice: ${x.hit} or more hits you`)}</div>`; }
function strikeAt(c, st, x, d, extra){ const f = c.g.fight, tot = sum(d) + num((st.you || {}).add) + num(extra), A_ = st.aim && F(c).aim ? st.aim : null, need = A_ ? Math.max(myNeed(c, st), A_.need) : myNeed(c, st);
  if(x.kill){ if(tot >= x.kill){ x.dead = true; f.last = `You roll ${tot}: ${x.n} is destroyed.`; } else f.last = `You roll ${tot}: nothing short of a straight ${x.kill} will stop ${x.n}.`; return; }
  if(x.undead && tot < x.undead){ f.last = `You roll ${tot}: only ${x.undead} or more harms ${x.n}.`; return; }
  if(x.spellOnly){ f.last = `You roll ${tot}: no weapon harms ${x.n}; only spells will do.`; return; }
  if(tot < need){ f.last = `You roll ${tot}: a miss (you need ${need}).`; return; }
  const pow = f.pow ? 10 : 0; f.pow = false;
  const raw = (tot - (A_ ? myNeed(c, st) : need) + (rul(c, 'rHit') === 'b' && myNeed(c, st) === 7 ? 1 : 0) + myBonus(c, st, x) + pow) * (A_ ? A_.mult : 1); let dm = Math.max(0, raw - num(x.arm));
  if(pow) f.lastPow = true;
  const bkD = book(c); if(bkD && bkD.myDmg){ const r2 = bkD.myDmg(c, st, x, dm, raw, H); if(r2 != null){ f.last2 = r2.note || ''; dm = r2.dm; } }
  x.lp = Math.max(0, x.lp - dm); f.last = `You roll ${tot}: a hit for ${raw}${x.arm ? `, less ${x.arm} for armor` : ''}: ${x.n} loses ${dm} (${x.lp} left)${x.lp <= (x.koAt != null ? x.koAt : 5) ? (x.lp <= 0 ? ', dead' : ', knocked out') : ''}.${f.last2 ? ' ' + f.last2 : ''}`; f.last2 = ''; }
const spEx = (c, x) => { const bk = book(c); return bk && bk.spellExtra ? num(bk.spellExtra(c, x, H)) : 0; };
function afterYou(c, st){ const f = c.g.fight; if(f.last !== c.g.log[0]) say(c, f.last); f.queue.shift(); { const bkS = book(c); if(bkS && bkS.afterStrike) bkS.afterStrike(c, st, f, 'you', H); } if(num(c.lp) <= 0) return fightEnd(c, st, false); if(!live(f).length || (st.winLeft != null && live(f).length <= st.winLeft) || (st.lossTo && f.list.some(x => x.lp0 - x.lp >= st.lossTo))) return fightEnd(c, st, true); nextTurn(c, st); }
function target(c){ const f = c.g.fight, L_ = live(f); return L_.find(x => x.i === f.tgt) || L_[0]; }
function foeStrike(c, st, x, d){ const f = c.g.fight; let tot = sum(d); { const bkA_ = book(c); if(bkA_ && bkA_.foeAdd) tot += num(bkA_.foeAdd(c, st, x, f, H, d)); }
  if(f.tank && f.tank.lp > 0){ const T = f.tank; if(tot < x.hit){ f.last = `${x.n} rolls ${tot}: it misses ${T.n}.`; return; } let dmT = tot - x.hit + num(x.dmg) + (x.flat ? x.flat - (tot - x.hit) : 0); dmT = Math.max(0, dmT);
    T.lp = Math.max(0, T.lp - dmT); f.last = `${x.n} rolls ${tot}: ${T.n} loses ${dmT} (${T.lp} left)${T.lp <= 0 ? `, and ${T.gone || 'is gone'}` : ''}.`; if(T.lp <= 0){ const bkT = book(c); if(bkT && bkT.tankGone) bkT.tankGone(c, f, H); } return; }
  if(x.auto){ f.last = `${x.n}: you lose ${x.auto}.`; return hurtMe(c, st, x.auto, x); }
  if(st.bolts && num(f.bolts ?? st.bolts) > 0 && !F(c).duck){ f.bolts = num(f.bolts ?? st.bolts) - 1;
    if(tot >= 5){ f.last = `${x.n} hurls a Lightning Bolt (${tot}): 10 damage (${f.bolts} bolts left).`; return hurtMe(c, st, 10, x, true); } f.last = `${x.n}'s Lightning Bolt misses (${tot}; ${f.bolts} left).`; return; }
  const need = f.invis && st.invis && st.invis.hit ? Math.max(x.hit, st.invis.hit) : x.hit;
  if(tot < need){ f.last = `${x.n} rolls ${tot}: a miss.`; if(st.poison === 'vampire') x.row = 0; f.row = 0; return; }
  if(st.oneHit){ f.last = `${x.n} rolls ${tot}: a hit. ${st.oneHit}`; c.lp = 0; return; }
  const bkF = book(c); if(bkF && bkF.foeHit){ const r3 = bkF.foeHit(c, st, x, tot, H); if(r3){ f.last = `${x.n} rolls ${tot}: ${r3}`; x.hits++; return; } }
  if(x.flat){ x.hits++; f.row = num(f.row) + 1; const dmf = Math.max(0, x.flat - (x.flatArm ? myArmour(c, st) : 0)); f.last = `${x.n} rolls ${tot}: a hit, and you lose ${dmf}.`; if(st.row && f.row >= st.row.n){ f.last += ` That is ${st.row.n} hits in a row. ${st.row.why || ''}`; c.lp = 0; return; } return hurtMe(c, st, dmf, x); }
  f.row = num(f.row) + 1; const rowN = st.row ? (f.invis && st.row.invis ? st.row.invis : st.row.n) : 0;
  const br = x.breath && (x.hits + 1) % 3 === 0 ? x.breath : 0;
  const raw = tot - need + (rul(c, 'rHit') === 'b' && need === 7 ? 1 : 0) + num(x.dmg) + br; let dm = Math.max(0, raw - myArmour(c, st));
  { const bkG = book(c); if(bkG && bkG.foeDmg) dm = Math.max(0, num(bkG.foeDmg(c, st, x, dm, H))); }
  if(st.disease) F(c)[st.disease] = 1;
  x.hits++; f.last = `${x.n} rolls ${tot}: a hit${br ? ', and a plume of fire' : ''} for ${raw}${myArmour(c, st) ? `, less ${myArmour(c, st)} for armor` : ''}: you lose ${dm}.`;
  if(st.poison === 'snake'){ f.last += ' The Snake\u2019s bite is deadly.'; return poisonDeath(c, st); }
  if(st.poison === 'vampire'){ x.row = num(x.row) + 1; if(x.row >= 2){ f.last += ' A second bite in a row: the poison kills you.'; return poisonDeath(c, st); } }
  if(st.row && f.row >= rowN){ f.last += ` That is ${rowN} hits in a row. ${st.row.why || ''}`; if(st.row.to != null){ f.rowTo = true; hurtMe(c, st, dm, x); return; } c.lp = 0; return; }
  hurtMe(c, st, dm, x); if(x.bp && dm > 0) F(c).bloodp = 1;
  if(st.poison === 'spider' && x.hits % 3 === 0 && num(c.lp) > 0){ f.venom = true; } }
function poisonDeath(c, st){ const f = c.g.fight; if(has(c, 'Antidote Spell scroll')){ f.antidote = true; return; } c.lp = 0; }
function hurtMe(c, st, dm, x, magic){ chgLP(c, -dm, {why:x.n}); if(magic) F(c).magicHurt = num(F(c).magicHurt) + dm; }
function afterFoe(c, st){ const f = c.g.fight; say(c, f.last); f.queue.shift(); { const bkS = book(c); if(bkS && bkS.afterStrike && num(c.lp) > 0) bkS.afterStrike(c, st, f, 'foe', H); }
  if(st.koBelow && num(c.lp) < st.koBelow){ if(num(c.lp) < 1) c.lp = 1; return fightEnd(c, st, 'ko'); }
  if(f.rowTo && num(c.lp) > 0){ f.rowTo = false; return breakOff(c, st, st.row.to); }
  if(num(c.lp) <= 0){ const bkR = book(c); if(bkR && bkR.canRes && bkR.canRes(c, H)){ f.resAsk = true; return; } return fightEnd(c, st, false); }
  if(st.lossTo && num(f.lp0me) - num(c.lp) >= st.lossTo) return fightEnd(c, st, 'ko');
  if(num(c.lp) <= 5 && rul(c, 'rKO') === 'a' && !st.noKO){ say(c, 'You fall unconscious.'); return fightEnd(c, st, 'ko'); }
  nextTurn(c, st); }
function fightEnd(c, st, won){ const f = c.g.fight; c.g.fight = null; c.g.q.shift();
  if(won === true){ const bkK = book(c); if(!(f.bribed && bkK && bkK.bribeNoKill)) for(const x of f.list) if(x.id) { const K = P(c).killed = P(c).killed || {}; K[x.id] = 1; const LK2 = F(c).lifeKilled = F(c).lifeKilled || {}; LK2[x.id] = 1; }
    if(!f.friendly || rul(c, 'rFRexp') === 'b') addExp(c, st.exp || 1, f.friendly ? 'as if you had won the fight' : 'a fight won'); markK(c, 'fight'); let pre = []; { const bkW = book(c); if(bkW && bkW.afterWin){ const r = bkW.afterWin(c, st, f, H); if(Array.isArray(r)) pre = r; } }
    const s = clone(pre.concat((f.bribed && st.bribed) || (f.friendly && st.peace) || st.win || [])); markWait(s); c.g.q.unshift(...s); return run(c); }
  if(won === 'ko' && st.ko){ const s = clone(st.ko); markWait(s); c.g.q.unshift(...s); return run(c); }
  if(won === 'ko' && st.lose){ const s = clone(st.lose); markWait(s); c.g.q.unshift(...s); return run(c); }
  if(st.dead){ c.lp = 0; const s = clone(st.dead); markWait(s); c.g.q.unshift(...s); return run(c); }
  die(c, won === 'ko' ? 'Knocked out, you are at your foe\u2019s mercy, and it has none.' : 'You are killed.'); }

/* throwing a spell: it costs its LIFE POINTS whether it works or not, and works on 7 or more */
const spBlocked = c => { const bk = book(c); return !!(bk && bk.spellBlocked && bk.spellBlocked(c)); };
function castRoll(c, k){ const z = (SPL(c) || []).find(y => y.k === k); if(!z || spLeft(c, k) < 1 || spBlocked(c)) return null;
  c.spl[k]--; const zc = book(c).spellCost ? book(c).spellCost(c, z) : z.cost; chgLP(c, -zc, {why:`throwing ${z.n}`}); if(num(c.lp) <= 0) return 'dead';
  const d = roll(2), v = sum(d), nd = z.need || 7; rec(z.n, d, 6, 0, `${nd} or more works`); const ok = v >= nd; say(c, `${z.n}: you roll ${v}, ${ok ? 'it works' : 'it fails'}.`);
  if(ok && z.once) c.spl[k] = 0; return ok; }
function spellOut(c, k){ if(k === 'pip'){ F(c).pip = 1; say(c, 'You are immune to the next poison you take.'); } if(k === 'ffs'){ c.ff = num(c.ff) + 10; say(c, `Ten Firefinger Bolts are yours (${c.ff}).`); } if(k === 'fbs'){ c.fb = num(c.fb) + 2; say(c, `Two Fireballs are yours (${c.fb}).`); } }

/* Friendly Reaction: one die for the foe, one die three times for you; Bribery: two dice, 8 or more */
function frView(c, st){ return `${L(esc(st.q || 'Test for a Friendly Reaction'), rul(c, 'rFR') === 'a' ? 'One die for your foe, then one die three times for you: if any of your throws is lower than his, he is Friendly.' : 'One die for your foe, then one die three times for you: if your three throws added together are lower than his, he is Friendly.')}${diceBtn('qfrroll', 'Roll for the Friendly Reaction', 4, null, 'One die for your foe and three for you')}`; }
function frRoll(c){ const bkR = book(c), boost = bkR && bkR.frBoost ? bkR.frBoost(c, H) : 0; if(boost === 'auto'){ say(c, 'A sure Friendly Reaction.'); return true; }
  const d = roll(4 + (boost === 'double' ? 3 : 0)), foe = d[0], me = d.slice(1), ok = rul(c, 'rFR') === 'a' ? me.some(v => v < foe) : sum(me) < foe;
  rec('Friendly Reaction', d, 6, 0, ''); say(c, `Your foe throws ${foe}; you throw ${me.join(', ')}: ${ok ? 'a Friendly Reaction' : 'no Friendly Reaction'}.`); return ok; }

/* ---------- views ---------- */
function stepView(c){
  const g = c.g, st = g.q[0];
  if(g.over){ const bk0 = book(c) || {}, nx = g.over === 'win' && bk0.next && B()[bk0.next] && B()[bk0.next].carryFrom === g.book ? B()[bk0.next] : null;
    return `<p class="gover ${g.over === 'win' ? 'won' : ''}">${esc(g.log[0] || '')}</p>${g.over !== 'win' ? recap(c) : ''}<div class="acts">${nx ? `<button class="go big" data-a="qnext">Go on to ${esc(nx.title)}</button>` : ''}${g.over !== 'win' ? '<button class="go big" data-a="qagain">Start again</button>' : ''}<button data-a="qquit">Leave the guide</button></div>`; }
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
    case 'poem': return `${L(esc(st.q || 'Write your poem'), esc(st.hint || (book(c) || {}).poemHint || 'Every second line should rhyme with the one before. The Fiend pays a Gold Piece for every line.'))}<div class="acts" style="display:block"><textarea id="qpoem" rows="8" style="width:100%;font:inherit" aria-label="Your poem">${esc(F(c).poem || '')}</textarea></div><div class="acts"><button class="go big" data-a="qpoem">${esc(st.btn || 'Hand the Fiend your poem')}</button></div>`;
    case 'cast': { const z = (SPL(c) || []).find(y => y.k === st.k) || {}; const left = spLeft(c, st.k);
      return `${L(esc(st.q || 'Throw ' + (z.n || 'the spell')), `It costs ${z.cost} LIFE POINTS whether it works or not, and works on ${z.need || 7} or more on two dice. ${left ? `${left} ${left === 1 ? 'throw' : 'throws'} left.` : 'You have no throws of it left.'}${spBlocked(c) ? ' The Resurrection Spell has used up your magic for now.' : ''}`)}${left && !spBlocked(c) ? diceBtn('qcasts', 'Throw ' + (z.n || 'the spell'), 2, null, `${z.need || 7} or more works`) : ''}${st.no ? `<div class="gopts"><button data-a="qcastno"><span>${esc(st.noq || 'Do something else')}</span></button></div>` : ''}`; }
    case 'shop': return shopView(c, st);
    case 'tele': { const seen = Object.keys(((c.maps||{})[c.g.book]||{n:{}}).n).filter(x => x !== 'start' && !/^d/.test(x) && x !== c.g.sec).sort((a, b) => num(a) - num(b));
      return `${L('The Teleportation Spell: to which Section you have visited?')}<div class="gopts">${seen.map(x => `<button data-a="qtelego" data-v="${esc(x)}"><span>Section ${esc(x)}</span></button>`).join('')}<button data-a="qtelego" data-v=""><span>Keep the scroll for later</span></button></div>`; }
    case 'pick': return `${L(esc(st.q || 'Choose'))}<div class="gopts">${st.o.map((x, i) => `<button data-a="qpick" data-v="${i}"><span>${esc(x[0])}</span></button>`).join('')}</div>`;
  }
  return '';
}
/* Merlin's lists: everything priced in Silver Pieces (10 to the Gold Piece); you may take back what you bought here */
const money = c => num(c.gold) * 10 + num(c.sp);
function setMoney(c, sp){ sp = Math.round(sp * 2) / 2; c.gold = Math.floor(sp / 10); c.sp = Math.round((sp - c.gold * 10) * 2) / 2; }
const sv = v => (v % 1 ? (v >= 1 ? Math.floor(v) + '½' : '½') : String(v));
function shopView(c, st){ const bk = book(c), b = c.g.bought = c.g.bought || {};
  const full = st.perVisit && st.max && st.base && Object.keys(b).reduce((t, k) => t + num(b[k]) - num((st.base || {})[k]), 0) >= st.max;
  const row = (it, i, grp) => { const [n, pr, o] = it, k = grp + ':' + i, got = num(b[k]), can = money(c) >= pr && !(o && o.one && got) && !(o && o.stock && got >= o.stock) && !full;
    return `<div class="crow"><span class="ck">${esc(n)}${o && o.note ? ` <small>${esc(o.note)}</small>` : ''}</span><span class="cv">${bk.freeShop ? (o && o.w != null ? `${o.w} off SPEED ` : '') : `${sv(pr)} SP `}${got ? `· <b>${got} ${bk.freeShop ? 'taken' : 'bought'}</b> <button class="chip" data-a="qsell" data-v="${grp}:${i}">${bk.freeShop ? 'Put it back' : 'Take one back'}</button>` : ''} <button class="chip"${can ? '' : ' disabled'} data-a="qbuy" data-v="${grp}:${i}">${bk.freeShop ? 'Take' : 'Buy'}</button></span></div>`; };
  return `${L(esc(st.q || 'Equip yourself'), bk.freeShop ? (bk.shopNote ? bk.shopNote(c) : '') : `You have ${num(c.gold)} Gold Pieces and ${sv(num(c.sp))} Silver Pieces (${sv(money(c))} Silver in all). Prices are in Silver Pieces.`)}
  ${(bk.shop || []).map(([title, list], g) => st.g != null && st.g !== g ? '' : `<h4>${esc(title)}${st.max ? ` <small>(up to ${st.max})</small>` : ''}</h4><div class="gsum">${list.map((it, i) => row(it, i, g)).join('')}</div>`).join('')}
  <div class="acts"><button class="go big" data-a="qshopdone">${esc(st.done || 'That is all I need')}</button></div>`; }
function shopItem(c, g, i){ const L_ = ((book(c).shop || [])[g] || [])[1] || []; return L_[i]; }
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
  const rows = [['LIFE POINTS', `${num(c.lp)} of ${cap(c)}${num(c.buf) ? ` (and ${num(c.buf)} from the Lady's draught)` : ''}`], ['EXPERIENCE', `${num(c.exp)}${num(c.perm) ? ` · ${num(c.perm)} PERMANENT LIFE POINTS` : ''}`], ['Gold Pieces', (book(c) || B()[keyFor(c)] || {}).silver ? `${num(c.gold)} and ${sv(num(c.sp))} Silver Pieces` : num(c.gold)],
    ...((book(c) || B()[keyFor(c)] || {}).noMagicRows ? [] : [['Lightning Bolts', num(c.ff)], ['Fireballs', num(c.fb)]]), ['Healing Potion doses', num(c.pot)], ['Salve', `${num(c.salve)} applications`], ['Equipment', inv(c).map(esc).join(', ') || 'nothing']];
  if(num(c.gems)) rows.splice(3, 0, ['Gemstones', `worth ${num(c.gems)} Gold Pieces`]);
  if(num(c.glob)) rows.push(['Globule wand', `${num(c.glob)} globules`]);
  { const bkW = book(c); if(bkW && bkW.sheetRows) rows.push(...bkW.sheetRows(c, H)); }
  if(SPL(c)) rows.push(['Spells', SPL(c).map(z => `${esc(z.n)} ${spLeft(c, z.k)}`).join(' · ') + (F(c).pip ? ' · immune to the next poison' : '')]);
  if(F(c).disease) rows.push(['Disease', 'the Wolfrat\u2019s bite: be healed before you leave the village']);
  if(num(F(c).headache) > 0) rows.push(['Headache', `you need 8 to hit for ${F(c).headache} more Sections`]);
  if(P(c).halfZombie) rows.push(['Half a Zombie', 'you never get the first strike']);
  const acts = [];
  if(c.g && !c.g.over && (!busy(c) || fi)){
    if(num(c.pot) > 0 && (num(c.lp) < cap(c) || ((book(c) || {}).potAlways && (book(c) || {}).potAlways(c))) && !(fi && (book(c) || {}).noPotInFight)) acts.push(`<button data-a="qpot">Drink a dose of Healing Potion (two dice)</button>`);
    if(num(c.salve) > 0 && num(c.lp) < cap(c)) acts.push(`<button data-a="qsalve">Use the salve (+${(book(c) || {}).salveLP || 3})</button>`);
    if(has(c, 'Healing Spell scroll') && num(c.lp) < cap(c)) acts.push(`<button data-a="qheal">Read the Healing Spell</button>`);
    if(has(c, 'snuffbox of healing snuff') && num(c.lp) < cap(c)) acts.push(`<button data-a="qsnuff">Take a pinch of the healing snuff (two dice twice; only once in a Section)</button>`);
    if(has(c, 'bowl of Residenter stew') && (num(c.lp) < cap(c) || F(c).disease)) acts.push(`<button data-a="qstew">Eat the bowl of Residenter stew (back to full; cures any illness)</button>`);
    if(!fi && !spBlocked(c)) for(const z of (SPL(c) || []).filter(y => y.out && spLeft(c, y.k) > 0 && !(y.k === 'pip' && F(c).pip))) acts.push(`<button data-a="qcast" data-v="${z.k}">Throw ${esc(z.n)} now (costs ${z.cost} LIFE POINTS; ${spLeft(c, z.k)} left)</button>`);
    { const bkK = book(c); if(bkK && bkK.sheetActs) for(const [lbl, k] of bkK.sheetActs(c, fi, H)) acts.push(`<button data-a="qbks" data-v="${esc(k)}">${esc(lbl)}</button>`); }
    if(has(c, 'magic ring') && !F(c).ringUsed) acts.push(`<button data-a="qring" data-v="r">Wear the ring on your right hand (+1 Lightning Bolt)</button><button data-a="qring" data-v="l">Wear the ring on your left hand (+25 LIFE POINTS)</button>`);
    if(!fi && canSleep(c)){ acts.push(`<button data-a="qsleep">Sleep (one die: 5 or 6 to rest safely)</button>`);
      if(has(c, 'Teleportation Spell scroll')) acts.push(`<button data-a="qtele">Read the Teleportation Spell</button>`); }
  }
  return `<details class="gstat"${c.g && c.g.sec === 'start' ? ' open' : ''}><summary>Your Quest Journal</summary><div class="gsum">${rows.map(([k, v]) => `<div class="crow"><span class="ck">${esc(k)}</span><span class="cv">${v}</span></div>`).join('')}</div>${acts.length ? `<div class="acts">${acts.join('')}</div>` : ''}</details>`; }
/* you may sleep when the book is waiting on a choice, and not while you are already in the Dreamtime */
const canSleep = c => !!(c.g && !c.g.over && !c.g.fight && !F(c).sleptAt && c.g.q[0] && c.g.q[0].t === 'choose' && c.g.sec !== 'start');
const canCarry = (c, key) => { const bk = B()[key] || {}, p = bk.carryFrom; return !!(p && c.gqCarry && c.gqCarry.from === p && (c.done || {})[p] === 'win'); };
function setupView(c, key){ const bk = B()[key];
  if((!c.gqReady || c.gqFor !== key) && canCarry(c, key)){ const k = c.gqCarry, keep = (bk.carryItems || []).filter(([from]) => k.inv.includes(from)).map(x => x[1]).filter(x => x !== 'Excalibur Junior' && x !== 'Dragonskin jacket');
    return `${L('Pip, as you left the end of ' + esc(B()[k.from].title), `You keep Excalibur Junior${(bk.carryItems || []).some(x => x[0] === 'Dragonskin jacket') && !k.inv.includes('Dragonskin jacket') ? '' : ' and the dragonskin jacket'}; ${keep.length ? 'you bring ' + esc(keep.join(', ')) : 'you found nothing on that adventure that you may bring'}${k.ff ? `; ${k.ff} Lightning Bolts` : ''}${k.fb ? `; ${k.fb} Fireballs` : ''}${bk.carryGold && (num(k.gold) || num(k.gems)) ? `; ${num(k.gold)} Gold Pieces${num(k.gems) ? ` and gems worth ${num(k.gems)}` : ''}` : ''}; ${Math.min(10, k.perm)} PERMANENT LIFE POINTS. You roll your LIFE POINTS afresh.`)}${L('A new Pip', 'Two dice times four, the best of three tries. ' + (bk.newNote || 'Merlin gives you Excalibur Junior and money to equip yourself.'))}<div class="acts"><button class="go big" data-a="qcarry">Carry on as this Pip</button><button data-a="qnew">Begin with a new Pip</button></div>`; }
  if(!c.gqReady || c.gqFor !== key) return `${L('Pip\u2019s LIFE POINTS', 'Two dice times four, the best of three tries. Merlin gives you the rest of your equipment in the story.')}<div class="acts"><button class="go big" data-a="qnew">Roll Pip\u2019s LIFE POINTS</button></div>`;
  return `${L(`LIFE POINTS: ${num(c.lpS)}`, `Your three tries: ${(c.lpTries || []).join(', ')}; the best is kept.${num(c.perm) ? ` Your ${num(c.perm)} PERMANENT LIFE POINTS are added.` : ''}`)}<div class="acts"><button class="go big" data-a="qstart">Begin the adventure</button></div>`; }
function card(c){
  const key = c.g ? c.g.book : keyFor(c), bk = B()[key]; if(!bk) return '';
  const map = api.mapView ? api.mapView(c, key) : '';
  if(!c.g) return `<section class="pn guide"><h2>Guided play</h2>${api.cover ? api.cover(key) : ''}${setupView(c, key)}${map}${rulingsPanel(c)}</section>`;
  const g = c.g, bkT_ = book(c), ss = bkT_ && bkT_.secTitle && bkT_.secTitle(String(g.sec)) ? esc(bkT_.secTitle(String(g.sec))) : g.sec === 'start' ? 'Before you begin' : /^d/.test(String(g.sec)) ? 'Dreamtime ' + esc(String(g.sec).slice(1)) : 'Section ' + esc(String(g.sec));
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
  qcarry(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g || !canCarry(c, key)) return; const k = clone(c.gqCarry);
    kit(c, bk); c.perm = Math.min(10, num(k.perm)); c.permE = 0; c.exp = 0; rollLP(c); c.gqReady = true; c.gqFor = key; if(!c.name || c.name === 'New hero') c.name = 'Pip';
    for(const [from, to] of bk.carryItems || []) if(k.inv.includes(from)) inv(c).push(to); c.ff = num(c.ff) + num(k.ff); c.fb = num(c.fb) + num(k.fb);
    if(bk.carryGold){ c.gold = num(c.gold) + num(k.gold); c.gems = num(c.gems) + num(k.gems); }
    c.sf = {carried:true}; c.pp = {}; c.gqCarried = key; },
  qnew(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g) return; if(bk.carryFrom){ c.perm = 0; c.permE = 0; c.exp = 0; c.sf = {}; c.pp = {}; c.gqCarried = null; } rollLP(c); c.gqReady = true; c.gqFor = key; c.exp = num(c.exp); kit(c, bk); if(!c.name || c.name === 'New hero') c.name = 'Pip'; },
  qstart(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g || !c.gqReady) return; const keep = c.gqCarried === key ? clone(c.sf || {}) : null; start(c, key); if(keep) Object.assign(F(c), keep); },
  qchoose(c, i){ const st = cur(c); if(!st || st.t !== 'choose') return; const o = st.o[num(i)]; if(!o || (o[2] && !test(c, o[2]))) return; nxt(c, o[1]); },
  qgoto(c){ const st = cur(c); if(!st || st.t !== 'goto') return; st.go = 1; run(c); },
  qroll(c){ rollDo(c); },
  qluck(c, v){ if(!c.g || !c.g.rr) return; const st0 = c.g.q[0] || {}; if(num(v) < 0 && c.g.rr.v + num(v) < num(st0.n || 2)) return; const r = c.g.rr.v + num(v); if(num(v)) say(c, `The Luckstone makes it ${r}.`); rollApply(c, r); },
  qpick(c, i){ const st = cur(c); if(!st || st.t !== 'pick') return; const x = st.o[num(i)]; if(!x) return; nxt(c, x[1]); },
  qnum(c){ const st = cur(c); if(!st || st.t !== 'num') return; const el = typeof document !== 'undefined' && document.getElementById('qnum'); const raw = el ? el.value : c._num, v = num(raw); if(raw === '' || raw == null || v < num(st.min) || (st.max && v > st.max)) return; F(c)[st.k] = v; nxt(c, []); },
  qsecret(c){ const st = cur(c); if(!st || st.t !== 'secret') return; const el = typeof document !== 'undefined' && document.getElementById('qsecret'); const v = String(num(el ? el.value : c._num));
    if(v === String(st.to)){ addExp(c, 1, 'a puzzle solved'); nxt(c, [{t:'goto', to:String(st.to)}]); } else if(st.alt && st.alt[v]){ nxt(c, clone(st.alt[v])); } else say(c, 'Nothing happens. That is not it.'); },
  qsecretno(c){ const st = cur(c); if(!st || st.t !== 'secret') return; nxt(c, st.no || []); },
  qpoem(c){ const st = cur(c); if(!st || st.t !== 'poem') return; const el = typeof document !== 'undefined' && document.getElementById('qpoem'); const t = el ? el.value : (c._poem || '');
    const n = t.split('\n').filter(x => x.trim()).length; if(!n) return; F(c).poem = t; F(c).poemLines = n; nxt(c, []); },
  qfightgo(c){ const st = cur(c), f = c.g && c.g.fight; if(!st || st.t !== 'fight' || !f || f.ph !== 'pre') return; startBlows(c, st); },
  qfr(c){ const st = cur(c), f = c.g && c.g.fight; if(!st || st.t !== 'fight' || !f || f.ph !== 'pre' || st.fr === false) return; const ok = frRoll(c);
    if(ok){ f.friendly = true; return fightEnd(c, st, true); } f.last = 'No Friendly Reaction: you must fight.'; startBlows(c, st); },
  qbribe(c){ const st = cur(c), f = c.g && c.g.fight; if(!st || st.t !== 'fight' || !f || f.ph !== 'pre' || !st.bribe) return; const bc = (st.bribeAmt || [0, 100, 500, 1000, 10000][st.bribe]) * (st.bribeEach ? f.list.length : 1); if(num(c.gold) + num(c.gems) < bc) return; if(st.bribeNeed){ if(!has(c, st.bribeNeed)) return; inv(c).splice(inv(c).indexOf(st.bribeNeed), 1); }
    const d = roll(2), ok = sum(d) >= 8; rec('Bribery', d, 6, 0, '8 or more is accepted'); const fromG = Math.min(num(c.gold), bc); c.gold -= fromG; c.gems = num(c.gems) - (bc - fromG); say(c, `You offer ${bc} Gold Pieces and roll ${sum(d)}: ${ok ? 'the bribe is accepted' : 'the bribe is refused'}.`);
    if(ok){ f.friendly = true; f.bribed = true; return fightEnd(c, st, true); } f.last = 'The bribe is refused: you must fight.'; startBlows(c, st); },
  qinit(c){ const st = cur(c), f = c.g && c.g.fight; if(!st || !f || !['roll','roll2','die1'].includes(f.ph)) return;
    if(f.ph === 'die1'){ const d = roll(1); rec('First strike', d, 6, 0, ''); f.order = d[0] > 1 ? 'you' : 'foe'; say(c, `You roll ${d[0]}: ${f.order === 'you' ? 'you' : 'your foe'} strike${f.order === 'you' ? '' : 's'} first.`); }
    else if(f.ph === 'roll2'){ let a, b; do { const d = roll(4); a = d[0] + d[1]; b = d[2] + d[3]; rec('First strike', d, 6, 0, 'two dice for you, then two for your foe'); } while(a === b); f.order = a > b ? 'you' : 'foe'; say(c, `You roll ${a}, your foe ${b}: ${f.order === 'you' ? 'you strike' : 'your foe strikes'} first.`); }
    else { let a, b; do { const d = roll(2); a = d[0]; b = d[1]; rec('First strike', d, 6, 0, 'you, then your foe'); } while(a === b); f.order = a > b ? 'you' : 'foe'; say(c, `You roll ${a}, your foe ${b}: ${f.order === 'you' ? 'you strike' : 'your foe strikes'} first.`); }
    buildRound(c, st, true); },
  qaim(c){ F(c).aim = !F(c).aim; },
  qtgt(c, i){ const f = c.g && c.g.fight; if(f) f.tgt = num(i); },
  qwpn(c, v){ const T = WPN(c); if(['ej','dagger','fist'].includes(v) || (T && T[v] != null && has(c, v))) F(c).wpn = v; },
  qatk(c){ const st = cur(c), f = c.g && c.g.fight; if(!st || !f || f.queue[0] !== 'you') return; const x = target(c); if(!x) return; const d = roll(2); f.atkD = d; rec('Your strike', d, 6, 0, `${myNeed(c, st)} or more hits`);
    if(luck(c) && !f.luckAsk){ const need = myNeed(c, st), tot = sum(d); f.luckDice = d; f.luckAsk = true; f.last = `You roll ${tot}${tot < need ? ` (a miss: ${need} needed)` : ''}.`; return; }
    strikeAt(c, st, x, d); afterYou(c, st); },
  qally(c){ const st = cur(c), f = c.g && c.g.fight; if(!st || !f || !/^ally/.test(String(f.queue[0]))) return; const bk = book(c); if(!bk || !bk.allyStrike) return; const x = target(c); if(!x) return; bk.allyStrike(c, st, f, f.queue[0], x, H); afterYou(c, st); },
  qask(c){ const st = cur(c), f = c.g && c.g.fight, bk = book(c); if(!st || !f || !f.ask || !bk || !bk.askRes) return; const A_ = f.ask, d = roll(A_.n || 2), v = sum(d); rec(A_.q, d, 6, 0, A_.hint || ''); f.ask = null; f.last = null; const r = bk.askRes(c, st, f, A_, v, d, H); if(r === 'dead'){ return fightEnd(c, st, false); } if(r === 'turn') return afterYou(c, st); if(r === 'win') return fightEnd(c, st, true); if(!live(f).length) return fightEnd(c, st, true); },
  qbkf(c, v){ const st = cur(c), f = c.g && c.g.fight, bk = book(c); if(!st || !f || !bk || !bk.FA || !bk.FA[v]) return; f.last = null; const r = bk.FA[v](c, st, f, H); if(r === 'turn') return afterYou(c, st); if(r === 'win') return fightEnd(c, st, true); if(r === 'flee') return; if(c.g.fight === f && !live(f).length) return fightEnd(c, st, true); },
  qbks(c, v){ const bk = book(c); if(!c.g || c.g.over || !bk || !bk.SA || !bk.SA[v]) return; const r = bk.SA[v](c, H); if(Array.isArray(r)){ c.g.q.unshift(...r); markWait(r); run(c); } },
  qres(c){ const st = cur(c), f = c.g && c.g.fight, bk = book(c); if(!f || !f.resAsk) return; f.resAsk = false; const ok = bk.resRoll(c, H); if(ok){ f.last = 'The Resurrection Spell works: you rise with all your LIFE POINTS and fight on.'; nextTurn(c, st); } else if(bk.canRes(c, H)) f.resAsk = true; else { c.g.noRes = true; fightEnd(c, st, false); } },
  qresno(c){ const st = cur(c), f = c.g && c.g.fight; if(!f || !f.resAsk) return; f.resAsk = false; c.g.noRes = true; fightEnd(c, st, false); },
  qfluck(c, v){ const st = cur(c), f = c.g && c.g.fight; if(!f || !f.luckAsk) return; f.luckAsk = false; const x = target(c); strikeAt(c, st, x, f.luckDice, num(v)); if(num(v)) f.last = 'The Luckstone adds 3. ' + f.last; afterYou(c, st); },
  qff(c){ const st = cur(c), f = c.g && c.g.fight; if(!f || f.queue[0] !== 'you' || num(c.ff) < 1) return; const x = target(c); c.ff--; const ex = spEx(c, x); if(x.kill){ x.dead = true; } else x.lp = Math.max(0, x.lp - 10 - ex); f.last = `"Firefinger!" A Lightning Bolt hits ${x.n} for ${10 + ex} (${c.ff} bolts left).`; afterYou(c, st); },
  qfb(c){ const st = cur(c), f = c.g && c.g.fight; if(!f || f.queue[0] !== 'you' || num(c.fb) < 1) return; const x = target(c), d = roll(2); c.fb--; rec('Fireball Away!', d, 6, 0, '6 or more hits');
    if(sum(d) >= 6){ const ex = spEx(c, x); if(x.kill) x.dead = true; else x.lp = Math.max(0, x.lp - 75 - ex); f.last = `"Fireball Away!" You roll ${sum(d)}: it hits ${x.n} for ${75 + ex}.`; } else f.last = `"Fireball Away!" You roll ${sum(d)}: it misses, wasted.`; afterYou(c, st); },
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
  qcast(c, k){ const st = cur(c), f = c.g && c.g.fight;
    if(f){ if(f.queue[0] !== 'you') return; const z = (SPL(c) || []).find(y => y.k === k); if(!z || !z.fight || (k === 'invis' && !st.invis)) return; const x = target(c);
      const ok = castRoll(c, k); if(ok === null) return; if(ok === 'dead'){ c.g.fight = null; return die(c, 'The spell costs your last LIFE POINTS.'); }
      if(!ok){ f.last = `${z.n} fails.`; return afterYou(c, st); }
      if(k === 'panic'){ f.panic = 1; f.last = 'P.A.N.I.C.: a spinning wall of light takes 4 more off every blow.'; }
      else if(k === 'pow'){ f.pow = 1; f.last = 'P.O.W.: your next blow does 10 more.'; }
      else if(k === 'pill'){ x.held = 3; x.laugh = true; f.last = `P.I.L.L.: ${x.n} falls about laughing and misses three turns.`; }
      else if(k === 'pad'){ const ex = spEx(c, x); if(x.kill) x.dead = true; else x.lp = Math.max(0, x.lp - 10 - ex); f.last = `P.A.D.: the dart hits ${x.n} for 10 (${x.lp} left).`; }
      else if(k === 'pir'){ f.pir = 1; f.last = 'Pi R Squared: from now on you strike twice each turn.'; }
      else if(k === 'invis'){ f.invis = 1; f.last = st.invis.why || 'You are invisible.'; }
      else if(book(c).castFx){ const r = book(c).castFx(c, st, f, k, x, H); if(r === 'win'){ say(c, f.last); return fightEnd(c, st, true); } }
      else { spellOut(c, k); f.last = z.n + ' works.'; }
      return afterYou(c, st); }
    const z = (SPL(c) || []).find(y => y.k === k); if(!z || !z.out || busy(c)) return; const ok = castRoll(c, k); if(ok === 'dead') return die(c, 'The spell costs your last LIFE POINTS.'); if(ok) spellOut(c, k); },
  qcasts(c){ const st = cur(c); if(!st || st.t !== 'cast') return; const ok = castRoll(c, st.k); if(ok === null) return; if(ok === 'dead') return die(c, 'The spell costs your last LIFE POINTS.'); if(ok) spellOut(c, st.k); nxt(c, ok ? st.y : st.n); },
  qcastno(c){ const st = cur(c); if(!st || st.t !== 'cast' || !st.no) return; nxt(c, st.no); },
  qbuy(c, v){ const st = cur(c); if(!st || st.t !== 'shop') return; const [g, i] = String(v).split(':').map(Number), it = shopItem(c, g, i); if(!it) return; const [n, pr, o] = it, b = c.g.bought = c.g.bought || {};
    if(st.perVisit && !st.base) st.base = clone(b);
    const tk = fl => Object.keys(b).filter(k => { const [gg, ii] = k.split(':').map(Number); const it2 = shopItem(c, gg, ii); return gg === g && it2 && fl(it2); }).reduce((t, k) => t + num(b[k]) - (st.perVisit ? num((st.base || {})[k]) : 0), 0);
    if(st.max && tk(() => true) >= st.max) return; if(o && o.cls && st.cap && st.cap[o.cls] != null && tk(it2 => (it2[2] || {}).cls === o.cls) >= st.cap[o.cls]) return;
    if(money(c) < pr || (o && o.one && b[g + ':' + i]) || (o && o.stock && num(b[g + ':' + i]) >= o.stock)) return; setMoney(c, money(c) - pr); b[g + ':' + i] = num(b[g + ':' + i]) + 1;
    if(o && o.k) c[o.k] = num(c[o.k]) + num(o.n); else inv(c).push(n); say(c, book(c).freeShop ? `You take ${n}.` : `You buy ${n} for ${sv(pr)} Silver Pieces.`); },
  qsell(c, v){ const st = cur(c); if(!st || st.t !== 'shop') return; const [g, i] = String(v).split(':').map(Number), it = shopItem(c, g, i); if(!it) return; const [n, pr, o] = it, b = c.g.bought || {};
    if(!num(b[g + ':' + i])) return; if(o && o.k){ if(num(c[o.k]) < num(o.n)) return; c[o.k] = num(c[o.k]) - num(o.n); } else { const j = inv(c).lastIndexOf(n); if(j < 0) return; inv(c).splice(j, 1); }
    b[g + ':' + i]--; setMoney(c, money(c) + pr); say(c, `You take back ${n}.`); },
  qshopdone(c){ const st = cur(c); if(!st || st.t !== 'shop') return; if(!(book(c) || {}).shopKeep) c.g.bought = {}; nxt(c, []); },
  qtelego(c, v){ const st = cur(c); if(!st || st.t !== 'tele') return; if(!v){ nxt(c, []); return; } const i = inv(c).indexOf('Teleportation Spell scroll'); if(i < 0) return; inv(c).splice(i, 1); say(c, `The Teleportation Spell takes you back to Section ${v}.`); c.g.q = []; enter(c, String(v)); },
  qlolly(c){ const st = cur(c), f = c.g && c.g.fight; if(!f || !has(c, 'magic lollipop') || num(c.lolly) < 1) return; const x = target(c), n = cap(c) - num(c.lp); if(n <= 0) return; c.lolly--; chgLP(c, n, {why:'a lick of the magic lollipop'}); if(x){ x.lp = Math.max(0, x.lp - n); f.last = `The lollipop: you gain ${n} and ${x.n} loses ${n} (${x.lp} left).`; say(c, f.last); } if(!num(c.lolly)){ const j = inv(c).indexOf('magic lollipop'); if(j >= 0) inv(c).splice(j, 1); } if(!live(f).length) return fightEnd(c, st, true); },
  qflee(c){ const st = cur(c); if(!st || st.t !== 'fight' || !st.flee) return; c.g.fight = null; nxt(c, st.flee[1]); },
  qfrroll(c){ const st = cur(c); if(!st || st.t !== 'fr') return; const ok = frRoll(c); nxt(c, ok ? st.y : st.n); },
  qbrroll(c){ const st = cur(c); if(!st || st.t !== 'bribe') return; const d = roll(2), ok = sum(d) >= 8; rec('Bribery', d, 6, 0, '8 or more'); c.gold = Math.max(0, num(c.gold) - st.cost); say(c, `Bribe: ${sum(d)}, ${ok ? 'accepted' : 'refused'}.`); nxt(c, ok ? st.y : st.n); },
  qpot(c){ if(!c.g || c.g.over || num(c.pot) < 1) return; const bkP = book(c); if(bkP && bkP.noPotInFight && c.g.fight) return; const d = roll(2); rec('Healing Potion', d, 6, 0, ''); c.pot--; chgLP(c, sum(d), {why:'a dose of Healing Potion'}); if(F(c).disease){ delete F(c).disease; say(c, 'The potion cures the disease.'); } if(bkP && bkP.onPotion) bkP.onPotion(c, H); },
  qsalve(c){ if(!c.g || c.g.over || num(c.salve) < 1) return; c.salve--; chgLP(c, (book(c) || {}).salveLP || 3, {why:'the salve'}); },
  qheal(c){ if(!has(c, 'Healing Spell scroll')) return; inv(c).splice(inv(c).indexOf('Healing Spell scroll'), 1); chgLP(c, cap(c) - num(c.lp), {why:'the Healing Spell'}); if(F(c).disease){ delete F(c).disease; say(c, 'The spell cures the disease.'); } },
  qring(c, v){ if(!has(c, 'magic ring') || F(c).ringUsed) return; F(c).ringUsed = true; if(v === 'r'){ c.ff = num(c.ff) + 1; say(c, 'On your right hand, the ring gives you one more Lightning Bolt.'); } else chgLP(c, 25, {why:'the ring on your left hand', over:true}); },
  qsleep(c){ if(!c.g || busy(c) || !canSleep(c)) return; const bk = book(c), d = roll(1); if(bk.onSleep) bk.onSleep(c); rec('Sleep', d, 6, 0, '5 or 6 to rest safely');
    if(d[0] >= 5){ say(c, `You roll ${d[0]}: a safe sleep.`); c.g.q.unshift({t:'roll', q:'A safe sleep: two dice of LIFE POINTS back', n:2, heal:true, why:'a safe sleep', luck:false}); return; }
    say(c, `You roll ${d[0]}: you are headed for the Dreamtime.`); F(c).sleptAt = c.g.sec; F(c).dreamQ = clone(c.g.q); c.g.q = [{t:'roll', q:'Enter the Dreamtime: two dice', n:2, luck:false, tbl:[[2, 12, [{t:'fn', f:'dreamGo'}]]]}]; },
  qsnuff(c){ if(!c.g || c.g.over || !has(c, 'snuffbox of healing snuff')) return; if(F(c).snuffAt === c.g.sec + ':' + (c.path || []).length){ say(c, 'A second pinch in the same Section: the snuff sends you to 14.'); return die(c); }
    F(c).snuffAt = c.g.sec + ':' + (c.path || []).length; const d = roll(4); rec('Healing snuff', d, 6, 0, ''); chgLP(c, sum(d), {why:'a pinch of the healing snuff'}); },
  qstew(c){ if(!c.g || c.g.over) return; const j = inv(c).indexOf('bowl of Residenter stew'); if(j < 0) return; inv(c).splice(j, 1); chgLP(c, cap(c) - num(c.lp), {why:'the Residenter stew'}); if(F(c).disease){ delete F(c).disease; say(c, 'The stew cures the disease.'); } },
  qtele(c){ if(!has(c, 'Teleportation Spell scroll') || !c.g || c.g.over) return; if((book(c) || {}).teleAny){ if(busy(c)) return; c.g.q.unshift({t:'tele'}); return; } inv(c).splice(inv(c).indexOf('Teleportation Spell scroll'), 1); const bk = book(c); say(c, 'The Teleportation Spell takes you back to the start of the adventure, alive, with all you carry.'); c.g.q = []; enter(c, bk.restart || 'forest'); },
  qrule(c, v){ const [k, o] = String(v).split(':'); const R = (book(c) || B()[keyFor(c)] || {}).rulings || []; if(!R.some(r => r.k === k) || !['a','b'].includes(o)) return; const f = F(c); f.rul = f.rul || {}; f.rul[k] = o; if(c.g) say(c, `Ruling: ${R.find(r => r.k === k)[o]}.`); },
  qrewind(c, i){ if(!c.g || !c.g.over) return; snapBack(c, i); },
  qagain(c){ c.g = null; c.gqReady = false; },
  qnext(c){ const bk = book(c); if(!bk || !c.g || c.g.over !== 'win' || !bk.next || !B()[bk.next]) return; const nb = B()[bk.next]; c.book = nb.title; c.g = null; c.path = []; c.gqFor = bk.next; c.gqReady = false; },
  qquit(c){ c.g = null; }
};
return {card, A:Acts, keyFor, start, enter, run, test, stepView, rollLP, kit,
  label:c => ({l:c.g ? c.g.sec : '', n:'', wm:false}),
  pageFor:(c, np) => { const key = c.g ? c.g.book : keyFor(c), bk = B()[key]; if(!bk || !bk.pdfPage) return 1; return bk.pdfPage(c.g ? c.g.sec : 'start', np); }};
};
