/* Guided play for the Golden Dragon gamebooks (Crypt of the Vampire and the rest). VIGOR (two dice + 20), PSI and AGILITY
   (one die + 3 each); fights by the table each book gives (two dice: one range wounds you, another wounds your foe);
   AGILITY and PSI rolls (two dice, your current score or less); FLEE (two dice: more than your AGILITY and you are hit
   as you turn). Every roll in play waits for a tap; only the scores at the start are rolled for you.
   Book files (books/gd1.js ...) hold the mechanics of each section; no text from the books is reproduced here. */
window.GDG = function(api){
const {esc, rnd, num, rec} = api;
const B = () => window.BOOKS || {};
const book = c => c.g && B()[c.g.book];
const clone = o => JSON.parse(JSON.stringify(o));
const norm = s => String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const say = (c, t) => { c.g.log.unshift(t); c.g.log = c.g.log.slice(0, 80); };
const d6 = () => rnd(6), roll = n => Array.from({length:n}, d6), sum = a => a.reduce((x, y) => x + y, 0);
const IDLE = [[5,2],[3,6],[4,1],[6,3],[2,5],[1,4]];
const PIPS = {1:[[50,50]],2:[[29,29],[71,71]],3:[[28,28],[50,50],[72,72]],4:[[29,29],[71,29],[29,71],[71,71]],5:[[28,28],[72,28],[50,50],[28,72],[72,72]],6:[[30,26],[70,26],[30,50],[70,50],[30,74],[70,74]]};
const dieFace = v => `<svg class="die idle" viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="22" class="ds"/><rect x="4" y="4" width="92" height="84" rx="22" class="db"/>${PIPS[v].map(([x,y])=>`<circle cx="${x}" cy="${y-3}" r="9" class="dp"/>`).join('')}</svg>`;
function diceBtn(a, label, n, v, hint){ const k = Math.max(1, n||2), faces = []; for(let i=0;i<k;i++) faces.push(dieFace(IDLE[(label.length+i)%6][i%2]));
  return `<button class="dicebtn" data-a="${a}"${v!=null?` data-v="${esc(v)}"`:''} data-n="${k}"><span class="dtray">${faces.join('')}</span><span class="dlab">${esc(label)}</span><span class="dhint">${esc(hint || `Tap to roll ${k} ${k===1?'die':'dice'}`)}</span></button>`; }
const L = (t, sub) => `<p class="gq">${t}</p>${sub ? `<p class="hint" style="margin-top:4px">${sub}</p>` : ''}`;
const F = c => (c.sf = c.sf || {});
const inv = c => (c.inv = c.inv || []);
const nk = s => norm(s);
const has = (c, n) => inv(c).some(x => nk(x) === nk(n));
const count = (c, n) => inv(c).filter(x => nk(x) === nk(n)).length;
const rul = (c, k) => ((F(c).rul || {})[k]) || 'a';
const STAT = {vig:'VIGOR', agi:'AGILITY', psi:'PSI'};
const mapOf = (c, key) => { c.maps = c.maps || {}; return c.maps[key] = c.maps[key] || {n:{}, e:{}}; };
const mark = (c, txt) => { if(!c.g || !c.g.sec || c.g.sec === 'start') return; const M = mapOf(c, c.g.book), s = c.g.sec, n = M.n[s] = M.n[s] || {v:0, notes:[]}; if(!n.notes.includes(txt)){ n.notes.push(txt); n.notes = n.notes.slice(-5); } };
function markK(c, k){ if(!c.g || !c.g.sec || c.g.sec === 'start') return; const M = mapOf(c, c.g.book), s = c.g.sec, n = M.n[s] = M.n[s] || {v:0, notes:[]}; n.k = n.k || {}; n.k[k] = 1; }
/* a score changes; it never goes above its normal level unless told so, and never below 0 */
function chg(c, k, n, o){ o = o || {}; const b = num(c[k]), N = num(c[k + 'N']); let v = b + n;
  if(n > 0 && !o.over) v = Math.min(v, Math.max(b, N)); if(o.min1 && v < 1) v = 1; c[k] = Math.max(0, v);
  if(c[k] !== b) say(c, `${STAT[k]} ${b} → ${c[k]}${o.why ? ' · ' + o.why : ''}.`); else if(n > 0) say(c, `Your ${STAT[k]} is already at its normal ${b}.`); }
/* the sword in your hand: a broken one takes 2 off your rolls in combat, Ganelon's ancient blade 1 */
const SWORDS = ['sword', 'blue sword', 'knight\u2019s sword', 'Ganelon\u2019s sword', 'broken sword'];
const SMOD = {'broken sword':-2, 'ganelonssword':-1};
const isSword = x => SWORDS.some(s => nk(s) === nk(x));
const wield = c => { const w = c.wield && has(c, c.wield) ? c.wield : inv(c).find(isSword); return w || null; };
const swordMod = c => { const bk_ = book(c); if(bk_ && bk_.smod) return num(bk_.smod(c)); const w = wield(c); if(!w) return -2; return num(SMOD[w] ?? SMOD[nk(w)]); };

/* conditions: has:item, f:flag, p:flag (lasting), gold>=N, wield:sword, lanterns>=N, vig<N, rul:k=v, seen:sec, !x, a|b, [and] */
function test(c, t){
  if(Array.isArray(t)) return t.every(x => test(c, x));
  if(typeof t === 'function') return !!t(c);
  t = String(t); if(t[0] === '!') return !test(c, t.slice(1));
  if(t.includes('|')) return t.split('|').some(x => test(c, x));
  let m;
  if((m = t.match(/^has:(.+)$/))) return has(c, m[1]);
  if((m = t.match(/^f:(.+)$/))) return !!F(c)[m[1]];
  if((m = t.match(/^p:(.+)$/))) return !!(c.pp || {})[m[1]];
  if((m = t.match(/^wield:(.+)$/))) return nk(wield(c) || '') === nk(m[1]);
  if((m = t.match(/^seen:(.+)$/))) return !!(((c.maps||{})[c.g.book]||{n:{}}).n[m[1]]);
  if((m = t.match(/^rul:(\w+)=(\w)$/))) return rul(c, m[1]) === m[2];
  if((m = t.match(/^lanterns(>=|<)(\d+)$/))){ const v = count(c, 'lantern') + (rul(c, 'rLamp') === 'b' ? count(c, 'oil-lamp') : 0); return m[1] === '>=' ? v >= +m[2] : v < +m[2]; }
  if((m = t.match(/^(gold|vig|agi|psi)(>=|<=|>|<|=)(-?\d+)$/))){ const v = num(c[m[1]]), n = +m[3]; return m[2]==='>=' ? v>=n : m[2]==='<=' ? v<=n : m[2]==='>' ? v>n : m[2]==='<' ? v<n : v===n; }
  const bk = book(c) || {}; if(bk.test){ const r = bk.test(c, t); if(r !== undefined) return !!r; }
  return false;
}

/* ---------- sections ---------- */
function keyFor(c){ const b = B(), n = norm(c.book); if(!n) return null; for(const k in b){ if(b[k].sys !== 'gd') continue; const t = norm(b[k].title); if(t && (n === t || n.includes(t) || t.includes(n))) return k; } return null; }
function kit(c, bk){ c.inv = (bk.kit || []).slice(); c.gold = num(bk.gold); c.wield = 'sword'; }
function start(c, key, at){
  const bk = B()[key];
  c.g = {book:key, sec:null, q:[], log:[], over:null};
  c.path = c.path || []; c.sf = {rul:(c.sf || {}).rul}; c.pp = c.pp || {};
  if(bk.begin) bk.begin(c);
  enter(c, at || bk.start);
}
function markWait(a){ if(!Array.isArray(a)) return; for(const x of a){ if(!x || typeof x !== 'object') continue;
  if(x.t === 'goto'){ if(/^\w+$/.test(String(x.to))) x.w = 1; continue; }
  if(x.t === 'choose'){ for(const o of x.o || []) if(Array.isArray(o[1])) markWait(o[1].filter(y => y && y.t !== 'goto')); continue; }
  for(const k of ['y','n','win','lose','then']) if(Array.isArray(x[k])) markWait(x[k]);
  if(Array.isArray(x.tbl)) for(const r of x.tbl) markWait(r[2]); } }
function enter(c, id){
  const bk = book(c), sec = bk.S[id];
  if(typeof globalThis.__enterHook === 'function') globalThis.__enterHook(id);
  if(!sec){ say(c, `Section ${id} is missing from the guide. Tell Claude about it.`); c.g.q = []; return; }
  const from = c.g.sec; id = String(id);
  if(id !== 'start' && num(c.vig) > 0) snapTake(c, id);
  if(from !== id) c.g.prev = from;
  c.g.sec = id; c.g.fight = null; c.g.flee = null;
  if(id !== 'start'){ c.path.push(id); c.path = c.path.slice(-400); }
  { const M = mapOf(c, c.g.book); if(!M.n[id]){ M.k = num(M.k) + 1; M.n[id] = {v:0, notes:[], o:M.k}; } M.n[id].v++;
    if(from && from !== id){ const k = from + '>' + id; M.e[k] = (M.e[k]||0) + 1; } }
  say(c, id === 'start' ? (bk.startLine || `You begin ${bk.title}.`) : `Turn to ${id}.`);
  const steps = clone(sec.s || []); markWait(steps); c.g.q = steps; run(c);
}
function finish(c, kind, why){
  const bk = book(c); c.g.over = kind; c.g.q = []; c.g.fight = null;
  c.done = c.done || {}; c.done[c.g.book] = kind;
  const Lb = api.lib(), lid = bk.id; Lb[lid] = Lb[lid] || {}; Lb[lid].own = true; Lb[lid].st = kind === 'win' ? 'done' : 'dead';
  if(kind === 'dead'){ mark(c, 'died here'); markK(c, 'dead'); }
  say(c, why || (kind === 'dead' ? 'You are dead.' : 'Your adventure ends here.'));
}
const die = (c, why) => finish(c, 'dead', why || 'Your adventure ends here.');
const dead = c => num(c.vig) <= 0;
const WAITS = ['choose','roll','test','fight','num','take','flee'];
function run(c){
  let guard = 0;
  while(c.g && !c.g.over && c.g.q.length && guard++ < 400){
    const st = c.g.q[0], bk = book(c);
    switch(st.t){
      case 'note': c.g.q.shift(); say(c, st.x); break;
      case 'goto': if(st.w && !st.go) return; c.g.q.shift(); return enter(c, String(st.to));
      case 'end': c.g.q.shift(); return finish(c, st.k || 'dead', st.x);
      case 'die': c.g.q.shift(); return die(c, st.x);
      case 'vig': c.g.q.shift(); { const k = st.k || 'vig', N = num(c[k + 'N']);
        const n = st.full ? N - num(c[k]) : st.set != null ? num(st.set) - num(c[k]) : st.n; if(n > 0 && st.full && num(c[k]) >= N) break;
        chg(c, k, n, {why:st.why, min1:st.min1, over:st.set != null}); if(k === 'vig' && dead(c)) return die(c, st.x || 'Your wounds are too many: you are dead.'); } break;
      case 'normal': c.g.q.shift(); { const k = st.k; c[k + 'N'] = num(c[k + 'N']) + st.n; c[k] = num(c[k + 'N']); say(c, `Your normal ${STAT[k]} is now ${c[k + 'N']}, and so is your current score.`); } break;
      case 'gold': c.g.q.shift(); { const b = num(c.gold); c.gold = Math.max(0, b + st.n); say(c, st.n >= 0 ? `+${st.n} Gold Pieces${st.why ? ' · ' + st.why : ''} (${c.gold}).` : `You lose ${b - c.gold} Gold Pieces (${c.gold} left).`); } break;
      case 'item': c.g.q.shift(); for(const n of [].concat(st.n)){ inv(c).push(n); say(c, `You take: ${n}.`); mark(c, n); markK(c, 'find'); } break;
      case 'drop': c.g.q.shift(); for(const n of [].concat(st.n)){ const i = inv(c).findIndex(x => nk(x) === nk(n)); if(i >= 0){ inv(c).splice(i, 1); say(c, `${n} is gone.`); } } break;
      case 'flag': c.g.q.shift(); F(c)[st.k] = st.v === undefined ? true : st.v; break;
      case 'unflag': c.g.q.shift(); delete F(c)[st.k]; break;
      case 'if': c.g.q.shift(); { const s = clone(test(c, st.c) ? st.y || [] : st.n || []); markWait(s); c.g.q.unshift(...s); } break;
      case 'fn': { c.g.q.shift(); const r = bk.fn[st.f](c, st, H); if(Array.isArray(r)){ markWait(r); c.g.q.unshift(...r); } if(c.g.over) return; break; }
      case 'choose': { const ok = st.o.filter(o => !o[2] || test(c, o[2]));
        if(!ok.length){ c.g.q.shift(); if(st.none){ const s = clone(st.none); markWait(s); c.g.q.unshift(...s); } else say(c, 'None of these choices fits what you have.'); break; }
        return; }
      case 'fight': if(!c.g.fight) initFight(c, st); return;
      default: if(WAITS.includes(st.t)) return; c.g.q.shift();
    }
  }
}
const H = {say:(...a) => say(...a), test:(...a) => test(...a), chg:(...a) => chg(...a), has:(...a) => has(...a), F:(...a) => F(...a), inv:(...a) => inv(...a), die:(...a) => die(...a), roll, sum, num, rec, kit:(...a) => kit(...a), enter:(...a) => enter(...a), clone, wield:(...a) => wield(...a), isSword};

/* ---------- plain dice and score tests ---------- */
function rollApply(c, v){ const st = c.g.q[0]; c.g.lastRoll = v; c.g.q.shift();
  if(st.k) F(c)[st.k] = v;
  if(st.hurt){ c.g.q.unshift({t:'vig', n:-v, why:st.why}); }
  const T = st.tbl || [], row = T.find(r => v >= r[0] && v <= r[1]); if(row){ const s = clone(row[2]); markWait(s); c.g.q.unshift(...s); }
  run(c); }
function rollDo(c){ const st = c.g.q[0]; if(!st || st.t !== 'roll') return; const n = st.n || 2, d = roll(n), p = st.plus && test(c, st.plus) ? 1 : 0, v = sum(d) + p;
  rec(st.q || 'Roll', d, 6, p, ''); say(c, `You roll ${d.join(' + ')}${p ? ' + 1' : ''} = ${v}.`); rollApply(c, v); }
function testDo(c, force){ const st = c.g.q[0]; if(!st || st.t !== 'test') return; const d = force ? [] : roll(st.dice || 2), v = sum(d), sc = num(c[st.k]), ok = force ? true : v <= sc;
  if(force){ say(c, `${STAT[st.k]} roll: ${force}: you succeed.`); c.g.q.shift(); const s0 = clone(st.y || []); markWait(s0); c.g.q.unshift(...s0); return run(c); }
  rec(`${STAT[st.k]} roll`, d, 6, 0, `${sc} or less succeeds`); say(c, `${STAT[st.k]} roll: ${v} against ${sc}: ${ok ? 'you succeed' : 'you fail'}.`);
  c.g.q.shift(); const s = clone(ok ? st.y || [] : st.n || []); markWait(s); c.g.q.unshift(...s); run(c); }

/* ---------- fights ----------
   foes: [{n, vig}]; rows: [[lo, hi, eff]] with eff {you:n} (you lose n), {foe:n} (your foe, or one you pick, loses n),
   {go:sec} (the fight changes: the book sends you elsewhere, the foe's VIGOR kept in carry); winAt:'one' (the fight
   ends when one foe falls); carry:'key' keeps the foes' VIGOR, from:'key' starts from it; flee: {to, how:'roll'|'free'|'die1',
   after:N (only after N rolls)}; weapon:'item' (not your sword: no sword penalty); lose: steps if you fall */
function initFight(c, st){
  let list = st.foes.map((x, i) => Object.assign({i, vig0:x.vig}, clone(x)));
  if(st.from && F(c)[st.from]){ const S_ = F(c)[st.from]; list = list.map((x, i) => Object.assign(x, {vig:S_.v[i] ?? x.vig, vig0:S_.v0[i] ?? x.vig0})); }
  c.g.fight = {list, rnd:st.from && F(c)[st.from] ? num(F(c)[st.from].rnd) : 0, last:null}; }
const liveFoes = f => f.list.filter(x => x.vig > 0);
const fmod = (c, st) => (st.weapon && rul(c, 'rCandle') === 'a' ? 0 : swordMod(c)) + (book(c).fmod ? num(book(c).fmod(c, st)) : 0) + (st.plusRound && c.g.fight ? st.plusRound * num(c.g.fight.rnd) : 0) + (st.firstMod && c.g.fight && !num(c.g.fight.rnd) ? st.firstMod : 0) + (c.g.fight && c.g.fight.plus ? num(c.g.fight.plus) : 0);
/* book actions: spells or powers usable at a step (where = 'fight', 'pend', 'test', 'flee') */
function bActs(c, where, st, f){ const bk_ = book(c); if(!bk_ || !bk_.acts) return ''; const L_ = bk_.acts(c, where, st, f) || [];
  return L_.length ? `<div class="gopts">${L_.map(a => `<button data-a="kbact" data-v="${esc(where + ':' + a.id)}"><span>${esc(a.label)}${a.hint ? `<br><small class="hint">${esc(a.hint)}</small>` : ''}</span></button>`).join('')}</div>` : ''; }
function fightView(c, st){ const f = c.g.fight;
  const bar = (v, mx) => { const p = mx > 0 ? Math.max(0, Math.min(100, Math.round(100 * v / mx))) : 0; return `<span class="bbar${p<=25?' low':''}"><i style="width:${p}%"></i></span>`; };
  const rows = f.list.map(y => `<div class="bfoe${y.vig <= 0 ? ' out' : ''}"><span class="bn">${esc(y.n)}</span>${bar(Math.max(0, y.vig), y.vig0)}<span class="bv">${Math.max(0, y.vig)}<small>/${y.vig0}</small></span></div>`).join('');
  const me = `<div class="bfoe"><span class="bn">VIGOR</span>${bar(num(c.vig), num(c.vigN))}<span class="bv">${num(c.vig)}<small>/${num(c.vigN)}</small></span></div>`;
  const card = `<div class="bcard"><div class="bside"><div class="bhead">${f.list.length > 1 ? 'Your foes' : esc(f.list[0].n)}</div>${rows}</div><div class="bvs">vs</div><div class="bside"><div class="bhead">${esc(c.name || 'You')}</div>${me}</div></div>`;
  const m = fmod(c, st), w = st.weapon ? st.weapon : (wield(c) || 'no sword');
  const table = `<ul class="hint" style="margin:6px 0 0 18px">${st.rows.map(([lo, hi, e]) => `<li>${lo === hi ? lo : lo + ' to ' + hi}: ${e.die ? 'you are slain' : e.fn ? esc(e.what || 'see the book') : e.go ? 'the fight changes (turn to ' + esc(e.go) + ')' : e.youDice ? esc(e.what || `you lose ${e.youDice} dice of VIGOR`) : e.you ? `you lose ${e.you} VIGOR${e.psi ? ` and ${e.psi} PSI` : ''}` : `${f.list.length > 1 ? 'a foe you choose' : esc(f.list[0].n)} loses ${e.foe} VIGOR`}</li>`).join('')}</ul>`;
  const head = `<div class="gfight"><p class="gfoe"><b>Combat</b>${f.rnd ? ` · roll ${f.rnd}` : ''}</p>${card}${table}<p class="hint">Fighting with ${esc(w)}${m ? ` (${m} on your rolls)` : ''}.${st.note ? ' ' + esc(st.note) : ''}</p>${f.last ? `<p class="hint">${esc(f.last)}</p>` : ''}`;
  if(f.pick){ const tg = liveFoes(f); return `${head}${L('Which foe loses the VIGOR?')}<div class="gopts">${tg.map(x => `<button data-a="kpick" data-v="${x.i}"><span>${esc(x.n)} (${x.vig})</span></button>`).join('')}</div></div>`; }
  if(f.pend){ const p = f.pend;
    if(p.dice) return `${head}${L('Several blows', `Roll ${p.dice} dice: you lose that many VIGOR.`)}${diceBtn('kdmg', 'Roll for the wounds', p.dice)}</div>`;
    if(p.sh && !p.sr) return `${head}${L(`You are hit for ${p.n} VIGOR`, 'Your shield: one die, and a 6 deflects the blow.')}${diceBtn('kshield', 'Roll for your shield', 1)}</div>`;
    return `${head}${L(`You are hit for ${p.n} VIGOR${num(c.vig) - p.n <= 0 ? ': it would kill you' : ''}`)}${bActs(c, 'pend', st, f)}<div class="gopts"><button data-a="kpend"><span>Take the wound</span></button></div></div>`; }
  if(f.chk){ const k = f.chk === 'hit' ? st.hitCheck : st.check; return `${head}${L(esc(k.q || 'A roll each round'), `${k.n === 1 ? 'One die' : 'Two dice'}: ${num(c[k.k])} or less (your current ${STAT[k.k]}).`)}${diceBtn('kchk', 'Roll', k.n || 1)}</div>`; }
  const canFlee = st.flee && !F(c).cursed && (!st.flee.after || f.rnd >= st.flee.after);
  const fl = canFlee ? `<div class="gopts"><button data-a="kflee"><span>${esc(st.flee.label || 'FLEE')}<br><small class="hint">${st.flee.how === 'free' || F(c).crossFlee ? 'no FLEE roll here: the next section says what happens' : 'two dice against your AGILITY for the blow at your back'}</small></span></button></div>` : st.flee && F(c).cursed ? '<p class="hint">The Hobgoblin\u2019s curse: you may never FLEE.</p>' : '';
  return `${head}${diceBtn('katk', 'Roll the dice', 2, null, m ? `Two dice ${m > 0 ? '+' + m : m} on your rolls` : 'Two dice')}${bActs(c, 'fight', st, f)}${fl}</div>`; }
function fightRoll(c, force){ const st = c.g.q[0], f = c.g.fight; if(!st || st.t !== 'fight' || !f || f.pick || f.pend || f.chk) return; f.undo = null;
  const d = force != null ? [Math.ceil(force / 2), Math.floor(force / 2)] : roll(2), m = force != null ? 0 : fmod(c, st), v = Math.max(2, sum(d) + m); rec('Combat', d, 6, m, ''); f.rnd++;
  const row = st.rows.find(r => v >= r[0] && v <= r[1]) || (v < st.rows[0][0] ? st.rows[0] : st.rows[st.rows.length - 1]), e = row[2];
  const tot = `${d.join(' + ')}${m ? ' ' + (m > 0 ? '+' + m : m) : ''} = ${v}`;
  if(d[0] === 6 && d[1] === 6 && book(c).dbl6 && book(c).dbl6(c)){ const L0 = liveFoes(f); f.last = `You roll a double 6: you strike right through the guard.`; say(c, f.last); if(L0.length > 1){ f.pick = {n:999, tot}; return; } return hitFoe(c, st, L0[0], 999, tot); }
  if(row[2].youDice){ f.last = `You roll ${tot}: ${row[2].what || 'several blows'}.`; say(c, f.last); f.pend = {dice:row[2].youDice, psi:0}; return; }
  if(e.go){ f.last = `You roll ${tot}.`; say(c, f.last); if(st.carry) F(c)[st.carry] = {v:f.list.map(x => x.vig), v0:f.list.map(x => x.vig0), rnd:f.rnd}; c.g.fight = null; c.g.q.shift(); c.g.q.unshift({t:'goto', to:e.go, w:1}); return run(c); }
  if(e.die){ f.last = `You roll ${tot}.`; say(c, f.last); c.g.fight = null; c.g.q.shift(); return die(c, e.die); }
  if(e.fn){ f.last = `You roll ${tot}.`; say(c, f.last); const r = book(c).fn[e.fn](c, st, H, f, v); if(Array.isArray(r)){ c.g.fight = null; c.g.q.shift(); markWait(r); c.g.q.unshift(...r); return run(c); } if(r === 'dead' || dead(c)) return fightEnd(c, st, false); if(!liveFoes(f).length) return fightEnd(c, st, true); return afterRoll(c, st, f); }
  if(e.you && e.unless && test(c, e.unless)){ f.last = `You roll ${tot}: ${e.what || 'a blow'}, but it does you no harm.`; say(c, f.last); return; }
  if(e.you){ if(e.flag) F(c)[e.flag] = true; if(e.hitChk && st.hitCheck) f.hitc = true; return hurt(c, st, f, e.you, e.psi || 0, tot); } 
  const L_ = liveFoes(f); if(L_.length > 1){ f.pick = {n:e.foe, tot}; return; }
  hitFoe(c, st, L_[0], e.foe, tot); }
/* a fight that lasts a fixed number of rolls (rounds:N, after:[steps]) */
function afterRoll(c, st, f){ if(st.rounds && c.g.fight === f && f.rnd >= st.rounds){ c.g.fight = null; c.g.q.shift(); if(st.carry) F(c)[st.carry] = {v:f.list.map(y => y.vig), v0:f.list.map(y => y.vig0), rnd:f.rnd}; const s = clone(st.after || []); markWait(s); c.g.q.unshift(...s); return run(c); } }
function hitFoe(c, st, x, n, tot){ const f = c.g.fight; if(book(c).foeDmg) n = num(book(c).foeDmg(c, st, f, n)); x.vig = Math.max(0, x.vig - n); f.last = `You roll ${tot}: ${x.n} loses ${n} VIGOR (${x.vig} left)${x.vig <= 0 ? ', and falls' : ''}.`; say(c, f.last);
  if(!liveFoes(f).length || (st.winAt === 'one' && x.vig <= 0) || (st.stopAt != null && liveFoes(f).every(y => y.vig <= st.stopAt))){ if(st.carry) F(c)[st.carry] = {v:f.list.map(y => y.vig), v0:f.list.map(y => y.vig0), rnd:f.rnd}; return fightEnd(c, st, true); }
  return afterRound(c, st, f); }
/* a wound from the combat table: the book may ask first (a shield roll, a spell to stop it) */
function hurt(c, st, f, n, psi, tot){ const bk_ = book(c), q = bk_.hitPend ? bk_.hitPend(c, st, f, n) : null;
  f.last = tot ? `You roll ${tot}: you lose ${n} VIGOR${psi ? ` and ${psi} PSI` : ''}.` : `You lose ${n} VIGOR.`;
  if(q && (q.sh || q.ask)){ f.pend = {n, psi, sh:!!q.sh, sr:false}; say(c, tot ? `You roll ${tot}: you are hit for ${n} VIGOR.` : `You are hit for ${n} VIGOR.`); return; }
  say(c, f.last); return wound(c, st, f, n, psi); }
function wound(c, st, f, n, psi){ f.pend = null; f.hurt = true; chg(c, 'vig', -n, {why:f.list.length > 1 ? 'the fight' : f.list[0].n}); if(psi) chg(c, 'psi', -psi, {why:f.list.length > 1 ? 'the fight' : f.list[0].n}); f.undo = {n, psi};
  if(dead(c) || (st.youBelow && num(c.vig) < st.youBelow)) return fightEnd(c, st, false); return afterRound(c, st, f); }
/* a roll every round besides the combat roll (st.check: {n, k, q, fail}) */
function afterRound(c, st, f){ if(c.g.fight === f && f.hitc){ f.hitc = false; f.chk = 'hit'; return; } if(st.check && c.g.fight === f){ f.chk = true; return; } return afterRoll(c, st, f); }
function fightEnd(c, st, won){ const cf_ = c.g.fight || {}; c.g.fight = null; c.g.q.shift();
  if(won){ markK(c, 'fight'); F(c).wins = num(F(c).wins) + 1; if(st.person) F(c).slew = true; const af = book(c).afterFight ? book(c).afterFight(c, st, cf_) || [] : []; const s = clone(af.concat(st.win || [])); markWait(s); c.g.q.unshift(...s); return run(c); }
  if(st.lose){ const s = clone(st.lose); markWait(s); c.g.q.unshift(...s); return run(c); }
  die(c, 'You are slain.'); }
/* FLEE: two dice; more than your AGILITY and the blow at your back costs 3 VIGOR */
function fleeView(c, st){ const how = st.how;
  return `${L('FLEE', how === 'die1' ? 'One die: 1 to 3 and you dodge the blow; 4 to 6 and you lose 3 VIGOR.' : `Two dice: ${num(c.agi)} or less (your AGILITY) and you dodge the parting blow; more and you lose ${st.hurt || 3} VIGOR.`)}${diceBtn('kfleeroll', 'Roll for the parting blow', how === 'die1' ? 1 : 2)}${bActs(c, 'flee', st)}`; }

/* ---------- views ---------- */
function stepView(c){
  const g = c.g, st = g.q[0];
  if(g.over){ return `<p class="gover ${g.over === 'win' ? 'won' : ''}">${esc(g.log[0] || '')}</p>${g.over !== 'win' ? recap(c) : ''}<div class="acts">${g.over !== 'win' ? '<button class="go big" data-a="kagain">Start again with a new hero</button>' : ''}<button data-a="kquit">Leave the guide</button></div>`; }
  if(!st) return '<p class="hint">Nothing to do here.</p>';
  switch(st.t){
    case 'choose': { const ok = st.o.map((o, i) => [o, i]).filter(([o]) => !o[2] || test(c, o[2]));
      return `${L(esc(st.q || 'What do you do?'), st.sub ? esc(st.sub) : '')}<div class="gopts">${ok.map(([o, i]) => `<button data-a="kchoose" data-v="${i}"><span>${esc(o[0])}</span>${o[3] ? `<b>${esc(o[3])}</b>` : ''}</button>`).join('')}</div>`; }
    case 'goto': return `<div class="gopts"><button data-a="kgoto"><span>Turn to ${esc(String(st.to))}</span></button></div>`;
    case 'roll': return `${L(esc(st.q || 'Roll the dice'), st.hint ? esc(st.hint) : '')}${diceBtn('kroll', `Roll ${st.n || 2} ${(st.n || 2) === 1 ? 'die' : 'dice'}`, st.n || 2)}${bActs(c, 'roll', st)}`;
    case 'test': return `${L(esc(st.q || `Roll your ${STAT[st.k]} or less`), `${(st.dice || 2) === 3 ? 'Three' : 'Two'} dice: ${num(c[st.k])} or less (your current ${STAT[st.k]}) succeeds.`)}${diceBtn('ktest', `${STAT[st.k]} roll`, st.dice || 2)}${bActs(c, 'test', st)}`;
    case 'fight': return c.g.fight ? fightView(c, st) : '';
    case 'flee': return fleeView(c, st);
    case 'num': return `${L(esc(st.q), st.hint ? esc(st.hint) : '')}<div class="acts"><input type="number" inputmode="numeric" id="knum" min="${st.min||0}" max="${st.max === 'gold' ? num(c.gold) : st.max||999}" style="max-width:9em"><button class="go big" data-a="knum">${esc(st.btn || 'OK')}</button></div>`;
    case 'take': { const T = F(c)._take || []; return `${L(esc(st.q || 'Take what you like'), `Up to ${st.max}: ${T.length} chosen.`)}<div class="chips">${st.o.map((x, i) => `<button class="chip${T.includes(i) ? ' on' : ''}" data-a="ktake" data-v="${i}" aria-pressed="${T.includes(i)}">${esc(x)}</button>`).join('')}</div><div class="gopts"><button data-a="ktakedone"><span>${esc(st.done || 'Done')}</span></button></div>`; }
  }
  return '';
}
const SNAPS = 6;
function snapTake(c, id){ const g = c.g; if(!g) return; const Ls = g.snaps || [];
  if(Ls.length && Ls[Ls.length-1].sec === String(id) && Ls[Ls.length-1].n === (c.path||[]).length) return;
  const d = JSON.stringify(c, (k, v) => (k === 'maps' || k === 'snaps') ? undefined : v);
  Ls.push({sec:String(id), n:(c.path||[]).length, d}); g.snaps = Ls.slice(-SNAPS); }
function snapBack(c, i){ const g = c.g, Ls = (g && g.snaps) || [], x = Ls[num(i)]; if(!x) return false; const keep = Ls.slice(0, num(i)), maps = c.maps, d = JSON.parse(x.d);
  for(const k of Object.keys(c)) if(k !== 'maps') delete c[k]; Object.assign(c, d); c.maps = maps; c.g.snaps = keep; say(c, `You go back to section ${x.sec} and try again.`); enter(c, x.sec); return true; }
function recap(c){ const g = c.g, Ls = (g.snaps || []).map((x, i) => Object.assign({i}, x)).reverse(), ev = g.log.slice(0, 10).reverse();
  return `<div class="grecap"><h4>How it happened</h4><ol class="glast">${ev.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
  ${Ls.length ? `<h4>Go back and try again</h4><p class="hint">Back to where you stood as you arrived; the dice fall afresh.</p><div class="gopts">${Ls.map((x, j) => `<button data-a="krewind" data-v="${x.i}"><span>${j === 0 ? 'Try section ' + esc(x.sec) + ' again' : 'Back to section ' + esc(x.sec)}</span></button>`).join('')}</div>` : ''}</div>`; }
function rulingsPanel(c){ const R = (book(c) || B()[keyFor(c)] || {}).rulings || []; if(!R.length) return ''; const cur = (F(c).rul || {});
  return `<details class="grules"><summary>Rulings (${R.length}): where the book can be read two ways</summary>${R.map(r => { const v = cur[r.k] || 'a'; return `<div class="grule"><p class="gq" style="font-size:16px">${esc(r.q)}</p>${r.why ? `<p class="hint">${esc(r.why)}</p>` : ''}<div class="chips">${['a','b'].map(o => `<button class="chip${v === o ? ' on' : ''}" data-a="krule" data-v="${r.k}:${o}" aria-pressed="${v === o}">${esc(r[o])}</button>`).join('')}</div></div>`; }).join('')}</details>`; }
const busy = c => !c.g || c.g.over || c.g.fight || (c.g.q[0] && !['choose','goto'].includes(c.g.q[0].t));
function sheet(c){
  const sw = inv(c).filter(isSword), w = wield(c);
  const rows = [['VIGOR', `${num(c.vig)} of ${num(c.vigN)}`], ['AGILITY', `${num(c.agi)} of ${num(c.agiN)}`], ['PSI', `${num(c.psi)} of ${num(c.psiN)}`], ['Gold Pieces', num(c.gold)],
    ['Your sword', w ? `${esc(w)}${swordMod(c) ? ` (${swordMod(c)} on your combat rolls)` : ''}` : 'none (2 off your combat rolls)'], ['Items', inv(c).map(esc).join(', ') || 'nothing']];
  if(F(c).cursed) rows.push(['The Hobgoblin\u2019s curse', 'you may never FLEE']);
  const acts = [];
  if(c.g && !c.g.over && !busy(c)){
    if(sw.length > 1) sw.filter(x => nk(x) !== nk(w || '')).forEach(x => acts.push(`<button data-a="kwield" data-v="${esc(x)}">Fight with the ${esc(x)}</button>`));
    if(has(c, 'bottle of azure liquid') && num(c.vig) < num(c.vigN)) acts.push(`<button data-a="kazure">Drink the azure liquid</button>`);
    (book(c).uses || []).forEach((u, i) => { if((!u.item || has(c, u.item)) && (!u.ok || u.ok(c))) acts.push(`<button data-a="kuse" data-v="${i}">${esc(u.label)}</button>`); });
  }
  return `<details class="gstat"${c.g && c.g.sec === 'start' ? ' open' : ''}><summary>Your Character Sheet</summary><div class="gsum">${rows.map(([k, v]) => `<div class="crow"><span class="ck">${esc(k)}</span><span class="cv">${v}</span></div>`).join('')}</div>${acts.length ? `<div class="acts">${acts.join('')}</div>` : ''}</details>`; }
const NAMES = ['Aldric Thorne', 'Brenna Ashfield', 'Corin Vale', 'Dagny Redhand', 'Edric of Morrow', 'Freya Stormwind', 'Gareth the Grim', 'Hild Ironsong', 'Ivo Blackbriar', 'Jessa Quickblade', 'Kael Duskwalker', 'Lyra Holloway'];
function setupView(c, key){ const bk = B()[key], P_ = bk.pregens || [];
  const pre = P_.length ? `<h4>Ready-made heroes</h4><div class="gopts">${P_.map((h, i) => `<button data-a="kpre" data-v="${i}"><span>${esc(h.name)}<br><small class="hint">VIGOR ${h.vig} · AGILITY ${h.agi} · PSI ${h.psi}</small></span></button>`).join('')}</div>` : '';
  if(!c.gdReady || c.gdFor !== key) return `${L('Your hero', 'VIGOR is two dice + 20; PSI and AGILITY are one die + 3 each. Take a ready-made hero or roll your own.')}${pre}<div class="acts"><button class="go big" data-a="knew">Roll a new hero</button></div>`;
  const ev = c.vigN >= 29 ? 'a tough fighter' : c.vigN <= 24 ? 'a little frail: fight with care' : 'a sturdy fighter';
  const ev2 = c.agiN >= 8 ? 'nimble' : c.agiN <= 5 ? 'clumsy on walls and ledges' : 'fairly agile', ev3 = c.psiN >= 8 ? 'strong-willed against sorcery' : c.psiN <= 5 ? 'open to sorcery and spells' : 'steady of mind';
  return `${L(`VIGOR ${c.vigN} · AGILITY ${c.agiN} · PSI ${c.psiN}`, `You are ${ev}, ${ev2} and ${ev3}. You carry ${(bk.kit || []).join(', ')} and ${num(bk.gold)} Gold Pieces.`)}
  <div class="acts"><label class="fld" style="max-width:20em"><span>Name</span><input id="kname" value="${esc(c.name && c.name !== 'New hero' ? c.name : '')}" aria-label="Your hero's name"></label><button data-a="krandname">Random name</button></div>
  <div class="acts"><button class="go big" data-a="kstart">Begin the adventure</button><button data-a="knew">Roll again</button></div>${pre}`; }
function card(c){
  const key = c.g ? c.g.book : keyFor(c), bk = B()[key]; if(!bk) return '';
  const map = api.mapView ? api.mapView(c, key) : '';
  if(!c.g) return `<section class="pn guide"><h2>Guided play</h2>${api.cover ? api.cover(key) : ''}${setupView(c, key)}${map}${rulingsPanel(c)}</section>`;
  const g = c.g, ss = g.sec === 'start' ? 'Before you begin' : 'Section ' + esc(String(g.sec));
  return `<section class="pn guide"><div class="ghd"><h2>${ss}</h2><span class="ghl">${Object.keys(((c.maps||{})[g.book]||{n:{}}).n).length > 1 ? '<button class="link" data-a="gtomap">Map</button>' : ''}${api.pdfOpen && api.pdfOpen() ? '' : '<button class="link" data-a="gpage">Show your book</button>'}</span></div>
  ${g.sec === 'start' && api.cover ? api.cover(key) : ''}<div class="gstep">${stepView(c)}</div>${api.lastRoll ? api.lastRoll() : ''}
  ${g.log.length ? `<ol class="grecent">${g.log.slice(0, 3).map(l => `<li>${esc(l)}</li>`).join('')}</ol>` : ''}
  ${sheet(c)}${map}${rulingsPanel(c)}
  <details class="glog"><summary>What happened (${g.log.length})</summary><ol>${g.log.slice().reverse().map(l => `<li>${esc(l)}</li>`).join('')}</ol></details></section>`;
}

/* ---------- actions ---------- */
const cur = c => c.g && c.g.q[0];
const nxt = (c, steps) => { c.g.q.shift(); const s = clone(steps || []); markWait(s); c.g.q.unshift(...s); run(c); };
function setStats(c, v, a, p){ c.vigN = c.vig = v; c.agiN = c.agi = a; c.psiN = c.psi = p; c.init = {vig:v, agi:a, psi:p}; }
const Acts = {
  knew(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g) return; setStats(c, sum(roll(2)) + 20, d6() + 3, d6() + 3); c.gdReady = true; c.gdFor = key; kit(c, bk); },
  kpre(c, i){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g) return; const h = (bk.pregens || [])[num(i)]; if(!h) return; setStats(c, h.vig, h.agi, h.psi); c.name = h.name; c.gdReady = true; c.gdFor = key; kit(c, bk); },
  krandname(c){ const el = typeof document !== 'undefined' && document.getElementById('kname'); const n = NAMES[Math.floor(Math.random() * NAMES.length)]; c.name = n; if(el) el.value = n; },
  kstart(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g || !c.gdReady) return; const el = typeof document !== 'undefined' && document.getElementById('kname'); const v = el ? el.value.trim() : (c._name || ''); if(v) c.name = v; else if(!c.name || c.name === 'New hero') c.name = 'Adventurer'; start(c, key); },
  kchoose(c, i){ const st = cur(c); if(!st || st.t !== 'choose') return; const o = st.o[num(i)]; if(!o || (o[2] && !test(c, o[2]))) return; nxt(c, o[1]); },
  kgoto(c){ const st = cur(c); if(!st || st.t !== 'goto') return; st.go = 1; run(c); },
  kroll(c){ rollDo(c); },
  ktest(c){ testDo(c); },
  katk(c){ fightRoll(c); },
  kpick(c, i){ const st = cur(c), f = c.g && c.g.fight; if(!f || !f.pick) return; const x = liveFoes(f).find(y => y.i === num(i)); if(!x) return; const p = f.pick; f.pick = null; hitFoe(c, st, x, p.n, p.tot); },
  kflee(c){ const st = cur(c), f = c.g && c.g.fight; if(!st || st.t !== 'fight' || !f || !st.flee || F(c).cursed || (st.flee.after && f.rnd < st.flee.after)) return;
    if(st.carry) F(c)[st.carry] = {v:f.list.map(y => y.vig), v0:f.list.map(y => y.vig0), rnd:f.rnd};
    c.g.fight = null; const how = F(c).crossFlee ? 'free' : st.flee.how || 'roll'; say(c, 'You FLEE.');
    if(how === 'free') return nxt(c, [{t:'goto', to:st.flee.to}]);
    nxt(c, [{t:'flee', how, to:st.flee.to, hurt:st.flee.hurt}]); },
  kdmg(c){ const st = cur(c), f = c.g && c.g.fight; if(!f || !f.pend || !f.pend.dice) return; const d = roll(f.pend.dice), v = sum(d); rec('The wounds', d, 6, 0, ''); f.pend = null; hurt(c, st, f, v, 0, d.join(' + ') + ' = ' + v); },
  kshield(c){ const st = cur(c), f = c.g && c.g.fight; if(!f || !f.pend || !f.pend.sh || f.pend.sr) return; const d = roll(1); rec('Your shield', d, 6, 0, d[0] === 6 ? 'deflected' : 'no');
    if(d[0] === 6){ say(c, 'Your shield: a 6! You deflect the blow.'); f.last = 'Your shield deflects the blow.'; f.pend = null; return afterRound(c, st, f); }
    say(c, `Your shield: ${d[0]}: it does not stop the blow.`); f.pend.sr = true; const q = book(c).hitPend ? book(c).hitPend(c, st, f, f.pend.n, true) : null; if(!(q && q.ask)) return wound(c, st, f, f.pend.n, f.pend.psi); },
  kpend(c){ const st = cur(c), f = c.g && c.g.fight; if(!f || !f.pend || f.pend.dice || (f.pend.sh && !f.pend.sr)) return; say(c, f.last || 'You take the wound.'); wound(c, st, f, f.pend.n, f.pend.psi); },
  kchk(c){ const st = cur(c), f = c.g && c.g.fight; if(!f || !f.chk) return; const k = f.chk === 'hit' ? st.hitCheck : st.check; if(!k) return; const d = roll(k.n || 1), v = sum(d), ok = v <= num(c[k.k]); rec(k.q || 'Roll', d, 6, 0, ok ? 'you are fine' : 'you fail');
    say(c, `${k.q || "Roll"}: ${v}: ${ok ? 'you succeed' : 'you fail'}.`); f.chk = false; if(!ok && k.failFn){ const r = book(c).fn[k.failFn](c, st, H, f); if(Array.isArray(r)){ c.g.fight = null; c.g.q.shift(); markWait(r); c.g.q.unshift(...r); return run(c); } return afterRoll(c, st, f); } if(!ok){ c.g.fight = null; c.g.q.shift(); return die(c, k.fail || 'You fall.'); } return afterRoll(c, st, f); },
  kbact(c, v){ const st = cur(c), f = c.g && c.g.fight, bk_ = book(c); if(!bk_ || !bk_.act || !st) return; const [where, id] = String(v).split(':');
    const ok = (bk_.acts(c, where, st, f) || []).some(a => a.id === id); if(!ok) return;
    const r = bk_.act(c, where, id, st, f, H);
    if(where === 'test' && r === 'pass') return testDo(c, bk_.passWhy || 'you cast the spell');
    if(where === 'roll' && r && r.set != null){ say(c, `You take a ${r.set}.`); return rollApply(c, r.set); }
    if(where === 'fight' && r && r.roll != null){ return fightRoll(c, r.roll); }
    if(where === 'flee' && r === 'dodge'){ say(c, 'You escape without the parting blow.'); return nxt(c, [{t:'goto', to:st.to}]); }
    if(where === 'pend' && r === 'cancel'){ say(c, 'You take no wound.'); f.last = 'The wound is stopped.'; f.pend = null; return afterRound(c, st, f); }
    if(f && where === 'fight'){ if(r && r.pick){ if(liveFoes(f).length > 1){ f.pick = {n:r.pick, tot:r.tot || ''}; return; } return hitFoe(c, st, liveFoes(f)[0], r.pick, r.tot || ''); } if(!liveFoes(f).length) return fightEnd(c, st, true); } },
  kfleeroll(c){ const st = cur(c); if(!st || st.t !== 'flee') return; const n = st.how === 'die1' ? 1 : 2, d = roll(n), v = sum(d), hit = n === 1 ? v >= 4 : v > num(c.agi);
    rec('The parting blow', d, 6, 0, hit ? 'you are hit' : 'you dodge it'); say(c, `The parting blow: you roll ${v}: ${hit ? 'you are hit' : 'you dodge it'}.`);
    if(hit){ chg(c, 'vig', -(st.hurt || 3), {why:'the blow at your back'}); if(dead(c)){ c.g.q.shift(); return die(c, 'Struck down as you turn to run, you fall.'); } }
    nxt(c, [{t:'goto', to:st.to}]); },
  knum(c){ const st = cur(c); if(!st || st.t !== 'num') return; const el = typeof document !== 'undefined' && document.getElementById('knum'); const raw = el ? el.value : c._num, v = num(raw); const mx = st.max === 'gold' ? num(c.gold) : num(st.max) || 999;
    if(raw === '' || raw == null || v < num(st.min) || v > mx) return; F(c)[st.k] = v; nxt(c, []); },
  ktake(c, i){ const st = cur(c); if(!st || st.t !== 'take') return; const T = F(c)._take = F(c)._take || [], k = num(i); const j = T.indexOf(k); if(j >= 0) T.splice(j, 1); else if(T.length < st.max) T.push(k); },
  ktakedone(c){ const st = cur(c); if(!st || st.t !== 'take') return; const T = F(c)._take || []; delete F(c)._take; for(const k of T){ inv(c).push(st.o[k]); say(c, `You take: ${st.o[k]}.`); } nxt(c, []); },
  kwield(c, v){ if(!c.g || busy(c) || !has(c, v) || !isSword(v)) return; c.wield = inv(c).find(x => nk(x) === nk(v)); say(c, `You now fight with the ${c.wield}; the other is slung on your back as a spare.`); },
  kuse(c, i){ const u = (book(c).uses || [])[num(i)]; if(!u || !c.g || busy(c) || (u.item && !has(c, u.item)) || (u.ok && !u.ok(c))) return; if(u.item && u.drop !== false) inv(c).splice(inv(c).findIndex(x => nk(x) === nk(u.item)), 1); u.run(c, H); },
  kazure(c){ if(!c.g || busy(c) || !has(c, 'bottle of azure liquid')) return; inv(c).splice(inv(c).findIndex(x => nk(x) === nk('bottle of azure liquid')), 1); chg(c, 'vig', num(c.vigN) - num(c.vig), {why:'the azure liquid'}); },
  krule(c, v){ const [k, o] = String(v).split(':'); const R = (book(c) || B()[keyFor(c)] || {}).rulings || []; if(!R.some(r => r.k === k) || !['a','b'].includes(o)) return; const f = F(c); f.rul = f.rul || {}; f.rul[k] = o; if(c.g) say(c, `Ruling: ${R.find(r => r.k === k)[o]}.`); },
  krewind(c, i){ if(!c.g || !c.g.over) return; snapBack(c, i); },
  kagain(c){ c.g = null; c.gdReady = false; },
  kquit(c){ c.g = null; }
};
return {card, A:Acts, keyFor, start, enter, run, test, stepView, kit,
  label:c => ({l:c.g ? c.g.sec : '', n:'', wm:false}),
  pageFor:(c, np) => { const key = c.g ? c.g.book : keyFor(c), bk = B()[key]; if(!bk || !bk.pdfPage) return 1; return bk.pdfPage(c.g ? c.g.sec : 'start', np); }};
};
