/* Guided play for The Cretan Chronicles (Bloodfeud of Altheus and the rest). You are Altheus: Might (4 + your weapon),
   Protection (10 + armor and weapon), Honor and Shame, the Wound Record (Healthy, Wounded, Seriously Wounded, Dead),
   the gods' Favor and Disfavor, your patron, one prayer to Zeus, and "taking a hint" at paragraphs printed in italics.
   Every roll waits for a tap. Book files (books/cr1.js ...) hold the mechanics of each paragraph; no text from the books is
   reproduced here. */
window.CRG = function(api){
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
const rul = (c, k) => ((F(c).rul || {})[k]) || 'a';
const GODS = ['Athena','Ares','Poseidon','Apollo','Aphrodite','Hera'];
const WD = ['Healthy','Wounded','Seriously Wounded','Dead'];
const mapOf = (c, key) => { c.maps = c.maps || {}; return c.maps[key] = c.maps[key] || {n:{}, e:{}}; };
const mark = (c, txt) => { if(!c.g || !c.g.sec || c.g.sec === 'start') return; const M = mapOf(c, c.g.book), s = c.g.sec, n = M.n[s] = M.n[s] || {v:0, notes:[]}; if(!n.notes.includes(txt)){ n.notes.push(txt); n.notes = n.notes.slice(-5); } };
function markK(c, k){ if(!c.g || !c.g.sec || c.g.sec === 'start') return; const M = mapOf(c, c.g.book), s = c.g.sec, n = M.n[s] = M.n[s] || {v:0, notes:[]}; n.k = n.k || {}; n.k[k] = 1; }

/* ---------- arms and armor: weapons {n,m,p}; armor {n,m,p,k} with one worn per kind, the rest spare ---------- */
const weap = c => (c.weap = c.weap || []), arm = c => (c.arm = c.arm || []);
const wield = c => { const W = weap(c); return W.find(w => w.n === c.wield) || W.slice().sort((a, b) => (b.m - a.m) || (b.p - a.p))[0] || null; };
const worn = c => { const by = {}; for(const a of arm(c)){ const k = a.k || nk(a.n); if(!by[k] || (a.p + a.m) > (by[k].p + by[k].m)) by[k] = a; } return Object.values(by); };
const divFoe = o => !!(o && o.foes && o.foes.some(x => x.divine));
const dv = (x, k, o) => (x.div && divFoe(o) && num(x[k]) > 0) ? x.div : num(x[k]);
function might(c, o){ o = o || {}; const w = o.noWeapon ? null : o.weaponOnly ? o.weaponOnly : wield(c); let m = num(c.mN) + (F(c).ares && !F(c).aresOff && !F(c).patronLost ? 2 : 0) + num(F(c).mBonus) + (w ? dv(w, 'm', o) : 0) + (o.noArmor ? 0 : worn(c).reduce((s, a) => s + num(a.m), 0));
  if(F(c).ruby === 'm') m += 2; return m; }
function prot(c, o){ o = o || {}; const w = o.noWeapon ? null : o.weaponOnly ? o.weaponOnly : wield(c); let p = num(c.pN) + (F(c).athena && !F(c).noAthena && !F(c).patronLost ? 1 : 0) + num(F(c).pBonus) + (w ? dv(w, 'p', o) : 0) + (o.noArmor ? 0 : worn(c).reduce((s, a) => s + dv(a, 'p', o), 0)); if(F(c).ruby === 'p') p += 2; return p; }
const godOf = (c, g) => (c.gods = c.gods || {})[g] || 'N';
const patron = c => F(c).patronLost ? '' : (c.patron || '');
function setHon(c, n, why){ const b = num(c.hon); if(n > 0 && F(c).honLock){ say(c, 'Your Honor is at 0 and cannot rise again until Zeus restores it.'); return; }
  c.hon = Math.max(0, b + n); if(c.hon === 0 && b > 0) F(c).honLock = true; say(c, `Honor ${b} → ${c.hon}${why ? ' · ' + why : ''}.`); }
function setSh(c, n, why){ const b = num(c.sh); c.sh = Math.max(0, b + n); say(c, `Shame ${b} → ${c.sh}${why ? ' · ' + why : ''}.`); }
function wound(c, n){ c.wd = Math.min(3, Math.max(0, num(c.wd) + n)); }

/* conditions: has:item, f:flag, p:flag, patron:God, god:God=F|N|D, hon>=N, sh>=N, wd>=N, weapon, armor, zeus (a prayer left), rul:k=v, seen:sec, !x, a|b, [and] */
function zeusLeft(c){ return !F(c).zeusUsed || num(F(c).zeusExtra) > 0 || num(F(c).ringZeus) > 0; }
function test(c, t){
  if(Array.isArray(t)) return t.every(x => test(c, x));
  if(typeof t === 'function') return !!t(c);
  t = String(t); if(t[0] === '!') return !test(c, t.slice(1));
  if(t.includes('|')) return t.split('|').some(x => test(c, x));
  let m;
  if((m = t.match(/^has:(.+)$/))) return has(c, m[1]);
  if((m = t.match(/^f:(.+)$/))) return !!F(c)[m[1]];
  if((m = t.match(/^patron:(.+)$/))) return patron(c) === m[1];
  if(t === 'nopatron') return !patron(c);
  if((m = t.match(/^god:(\w+)=([FND])$/))) return godOf(c, m[1]) === m[2];
  if(t === 'zeus') return zeusLeft(c);
  if(t === 'carried') return !!F(c).carried;
  if(t === 'weapon') return weap(c).length > 0;
  if((m = t.match(/^seen:(.+)$/))) return !!(((c.maps||{})[c.g.book]||{n:{}}).n[m[1]]);
  if((m = t.match(/^rul:(\w+)=(\w)$/))) return rul(c, m[1]) === m[2];
  if((m = t.match(/^(hon|sh|wd|gold)(>=|<=|>|<|=)(-?\d+)$/))){ const v = num(c[m[1]]), n = +m[3]; return m[2]==='>=' ? v>=n : m[2]==='<=' ? v<=n : m[2]==='>' ? v>n : m[2]==='<' ? v<n : v===n; }
  const bk = book(c) || {}; if(bk.test){ const r = bk.test(c, t); if(r !== undefined) return !!r; }
  return false;
}

/* ---------- paragraphs ---------- */
function prevKey(key){ const b = B(), bk = b[key]; if(!bk) return null; const n = +String(bk.id).split(':')[1]; for(const k in b) if(b[k].sys === 'cr' && +String(b[k].id).split(':')[1] === n - 1) return k; return null; }
const canCarry = (c, key) => { const p = prevKey(key); return !!(p && c.done && c.done[p] === 'win' && c.carry && c.carry.from === p); };
function keyFor(c){ const b = B(), n = norm(c.book); if(!n) return null; for(const k in b){ if(b[k].sys !== 'cr') continue; const t = norm(b[k].title); if(t && (n === t || n.includes(t) || t.includes(n))) return k; } return null; }
function newHero(c, bk){ c.mN = 4; c.pN = 10; c.hon = 7; c.sh = 0; c.wd = 0; c.weap = [{n:'club', m:1, p:0}]; c.arm = []; c.inv = (bk.kit || []).slice(); c.gods = {}; c.patron = ''; c.wield = ''; }
function start(c, key, at, carried){
  const bk = B()[key];
  c.g = {book:key, sec:null, q:[], log:[], over:null};
  c.path = c.path || []; c.sf = {rul:(c.sf || {}).rul, carried:!!carried};
  if(carried){ const k = c.carry || {}; if(c.patron === 'Ares') c.sf.ares = true; if(c.patron === 'Athena') c.sf.athena = true; if(k.nohint) c.sf.noHintPen = true; if(num(k.zeusExtra)) c.sf.zeusExtra = num(k.zeusExtra); c.intel = num(k.intel); }
  if(bk.begin) bk.begin(c);
  enter(c, at || bk.start);
}
function markWait(a){ if(!Array.isArray(a)) return; for(const x of a){ if(!x || typeof x !== 'object') continue;
  if(x.t === 'goto'){ if(/^\w+$/.test(String(x.to))) x.w = 1; continue; }
  if(x.t === 'choose'){ for(const o of x.o || []) if(Array.isArray(o[1])) markWait(o[1].filter(y => y && y.t !== 'goto')); continue; }
  for(const k of ['y','n','win','then']) if(Array.isArray(x[k])) markWait(x[k]);
  if(Array.isArray(x.tbl)) for(const r of x.tbl) markWait(r[2]); } }
function enter(c, id){
  const bk = book(c), sec = bk.S[id];
  if(typeof globalThis.__enterHook === 'function') globalThis.__enterHook(id);
  if(bk.onEnter && c.g) bk.onEnter(c, id, H);
  if(!sec){ say(c, `Paragraph ${id} is missing from the guide. Tell Claude about it.`); c.g.q = []; return; }
  const from = c.g.sec; id = String(id);
  if(id !== 'start' && num(c.wd) < 3) snapTake(c, id);
  if(from !== id) c.g.prev = from;
  c.g.sec = id; c.g.fight = null;
  if(id !== 'start'){ c.path.push(id); c.path = c.path.slice(-400); }
  { const M = mapOf(c, c.g.book); if(!M.n[id]){ M.k = num(M.k) + 1; M.n[id] = {v:0, notes:[], o:M.k}; } M.n[id].v++;
    if(from && from !== id){ const k = from + '>' + id; M.e[k] = (M.e[k]||0) + 1; } }
  say(c, id === 'start' ? (bk.startLine || `You begin ${bk.title}.`) : `Turn to ${id}.`);
  const steps = clone(sec.s || []); markWait(steps); c.g.q = steps; run(c);
}
function finish(c, kind, why){
  const bk = book(c); c.g.over = kind; c.g.q = []; c.g.fight = null; c.g.zeusTo = null;
  c.done = c.done || {}; c.done[c.g.book] = kind;
  if(kind === 'win') c.carry = {from:c.g.book, hon:num(c.hon), sh:num(c.sh), weap:clone(weap(c)), arm:clone(c.arm || []), inv:clone(c.inv || []), gods:clone(c.gods || {}), patron:c.patron, wield:c.wield || '', nohint:!!F(c).noHintPen, intel:num(c.intel), zeusExtra:num(F(c).zeusExtra)};
  const Lb = api.lib(), lid = bk.id; Lb[lid] = Lb[lid] || {}; Lb[lid].own = true; Lb[lid].st = kind === 'win' ? 'done' : 'dead';
  if(kind === 'dead'){ mark(c, 'died here'); markK(c, 'dead'); }
  say(c, why || (kind === 'dead' ? 'Altheus is dead.' : 'Your adventure ends here.'));
}
/* death: Zeus may save you once (to the paragraph the book names), unless the book says he will not */
function die(c, why, zeusTo){ c.wd = 3; c.g.fight = null; c.g.q = [];
  if(zeusTo && zeusLeft(c)){ c.g.zeus = String(zeusTo); c.g.q = [{t:'zeus'}]; say(c, why || 'You fall, and your life ebbs away.'); return; }
  finish(c, 'dead', why); }
function shameCheck(c){ if(num(c.sh) > num(c.hon) && c.g && !c.g.over){ finish(c, 'dead', 'Your Shame has risen above your Honor: Zeus strikes you down, and no prayer can save you.'); return true; } return false; }
const WAITS = ['choose','roll','fight','num','pick','zeus','spend','aid','race','hint','box','bluff','conceal'];
function run(c){
  let guard = 0;
  while(c.g && !c.g.over && c.g.q.length && guard++ < 400){
    const st = c.g.q[0], bk = book(c);
    switch(st.t){
      case 'note': c.g.q.shift(); say(c, st.x); break;
      case 'goto': if(shameCheck(c)) return; if(st.w && !st.go) return; c.g.q.shift(); return enter(c, String(st.to));
      case 'end': c.g.q.shift(); return finish(c, st.k || 'dead', st.x);
      case 'die': c.g.q.shift(); return die(c, st.x, st.zeus);
      case 'hon': c.g.q.shift(); setHon(c, st.n, st.why); break;
      case 'sh': c.g.q.shift(); setSh(c, st.n, st.why); break;
      case 'wound': c.g.q.shift(); { const b = num(c.wd); wound(c, st.n == null ? 1 : st.n); if(st.set != null) c.wd = st.set; say(c, `You are ${WD[c.wd]}${st.why ? ' · ' + st.why : ''}.`); if(c.wd >= 3) return die(c, 'Your wounds are too many.', st.zeus); } break;
      case 'item': c.g.q.shift(); for(const n of [].concat(st.n)){ inv(c).push(n); say(c, `You take: ${n}.`); mark(c, n); markK(c, 'find'); } break;
      case 'drop': c.g.q.shift(); for(const n of [].concat(st.n)){ const i = inv(c).findIndex(x => nk(x) === nk(n)); if(i >= 0){ inv(c).splice(i, 1); say(c, `${n} is gone.`); } } break;
      case 'weapon': c.g.q.shift(); weap(c).push(Object.assign({n:st.n, m:num(st.m), p:num(st.p)}, st.div ? {div:st.div} : {})); say(c, `You take the ${st.n} (Might ${num(st.m)}, Protection ${num(st.p)}).`); markK(c, 'find'); if(st.wield) c.wield = st.n; break;
      case 'armor': c.g.q.shift(); arm(c).push({n:st.n, m:num(st.m), p:num(st.p), k:st.k || nk(st.n)}); say(c, `You take the ${st.n} (Protection ${num(st.p)}${num(st.m) ? ', Might ' + num(st.m) : ''}).`); markK(c, 'find'); break;
      case 'strip': c.g.q.shift(); stripAll(c, st); break;
      case 'god': c.g.q.shift(); { if(patron(c) === st.g && !st.evenPatron){ if(st.ifPatron) { const s = clone(st.ifPatron); markWait(s); c.g.q.unshift(...s); } break; } (c.gods = c.gods || {})[st.g] = st.v; say(c, `${st.g}: ${st.v === 'F' ? 'you are in Favor' : st.v === 'D' ? 'you are in Disfavor' : 'Neutral to you'}.`); } break;
      case 'patron': c.g.q.shift(); c.patron = st.g; delete (c.gods || {})[st.g]; say(c, `${st.g} is your patron.`); if(st.g === 'Ares') F(c).ares = true; if(st.g === 'Athena') F(c).athena = true; break;
      case 'flag': c.g.q.shift(); F(c)[st.k] = st.v === undefined ? true : st.v; break;
      case 'unflag': c.g.q.shift(); delete F(c)[st.k]; break;
      case 'if': c.g.q.shift(); { const s = clone(test(c, st.c) ? st.y || [] : st.n || []); markWait(s); c.g.q.unshift(...s); } break;
      case 'fn': { c.g.q.shift(); const r = bk.fn[st.f](c, st, H); if(Array.isArray(r)){ markWait(r); c.g.q.unshift(...r); } if(c.g.over) return; break; }
      case 'choose': { const ok = st.o.filter(o => !o[2] || test(c, o[2]));
        if(!ok.length){ c.g.q.shift(); if(st.none){ const s = clone(st.none); markWait(s); c.g.q.unshift(...s); } else say(c, 'None of these choices fits.'); break; }
        return; }
      case 'fight': if(!c.g.fight) initFight(c, st); return;
      default: if(WAITS.includes(st.t) || (bk.views && bk.views[st.t])) return; c.g.q.shift();
    }
  }
}
/* stripped of arms: kind 'all' (weapons and armor), 'weapons', 'armor', 'best' (the strongest weapon and armor) */
function stripAll(c, st){ const k = st.k || 'all';
  if(k === 'best'){ const W = weap(c).slice().sort((a, b) => (b.m + b.p) - (a.m + a.p))[0];
    if(has(c, 'ruby amulet') && (!W || W.m + W.p < 5)){ inv(c).splice(inv(c).findIndex(x => nk(x) === nk('ruby amulet')), 1); say(c, 'You lose the ruby amulet (it counts as your best weapon).'); } else if(W) weap(c).splice(weap(c).indexOf(W), 1);
    const A_ = arm(c).slice().sort((a, b) => (b.p + b.m) - (a.p + a.m))[0]; if(A_) arm(c).splice(arm(c).indexOf(A_), 1);
    say(c, `You lose ${[W && 'the ' + W.n, A_ && 'the ' + A_.n].filter(Boolean).join(' and ') || 'nothing'}.`); return; }
  if(k === 'bestWeapon'){ const W = weap(c).slice().sort((a, b) => (b.m + b.p) - (a.m + a.p))[0]; if(W){ weap(c).splice(weap(c).indexOf(W), 1); say(c, `You lose the ${W.n}.`); } return; }
  if(k === 'all' || k === 'weapons'){ c.weap = []; }
  if(k === 'all' || k === 'armor'){ c.arm = []; }
  say(c, k === 'weapons' ? 'You have lost all your weapons.' : k === 'armor' ? 'You have lost all your armor.' : 'You have lost all your weapons and armor.'); }
const H = {say:(...a) => say(...a), test:(...a) => test(...a), setHon:(...a) => setHon(...a), setSh:(...a) => setSh(...a), has:(...a) => has(...a), F:(...a) => F(...a), inv:(...a) => inv(...a), die:(...a) => die(...a), roll, sum, num, rec, clone, weap:(...a) => weap(...a), arm:(...a) => arm(...a), might:(...a) => might(...a), prot:(...a) => prot(...a), patron:(...a) => patron(...a), godOf:(...a) => godOf(...a), enter:(...a) => enter(...a), useZeus:(...a) => useZeus(...a), wound:(...a) => wound(...a), finish:(...a) => finish(...a), visit:(c, id) => { const M = mapOf(c, c.g.book); if(!M.n[id]){ M.k = num(M.k) + 1; M.n[id] = {v:0, notes:[], o:M.k}; } M.n[id].v++; const k = c.g.sec + '>' + id; M.e[k] = (M.e[k]||0) + 1; }};

/* ---------- plain dice ---------- */
function rollApply(c, v){ const st = c.g.q[0]; c.g.lastRoll = v; c.g.q.shift();
  if(st.k) F(c)[st.k] = v;
  const T = st.tbl || [], row = T.find(r => v >= r[0] && v <= r[1]); if(row){ const s = clone(row[2]); markWait(s); c.g.q.unshift(...s); }
  run(c); }
function rollDo(c){ const st = c.g.q[0]; if(!st || st.t !== 'roll') return; const n = st.n || 2, d = roll(n), sp0 = st.addSpend ? num(F(c)._spent) : 0, add = st.addSpend === 'five' ? Math.floor(sp0 / 5) : st.addSpend === 'neg' ? -sp0 : sp0, v = sum(d) + add + num(st.add);
  rec(st.q || 'Roll', d, 6, add + num(st.add), ''); say(c, `You roll ${d.join(' + ')}${add ? ' + ' + add : ''}${num(st.add) ? ' + ' + num(st.add) : ''} = ${v}.`); if(st.addSpend){ delete F(c)._spent; } rollApply(c, v); }

/* ---------- combat ----------
   foes: [{n, m, p, human, wd (wounds already taken), noKill (fights on at Seriously Wounded with one die)}]
   o: first:'foe'; retreat: sec (or false); surrender: sec; atSW: sec (when every foe is Seriously Wounded); win: steps when the foe is dead;
   zeus: sec (if you die, Zeus may save you there); noZeus; hits: [n, sec] (a set number of hits wins); rounds: [n, sec];
   mob: {kills, to} (one combined attack that weakens by 1 Might per hit); mMod / pMod (this fight only); youWd (you start Wounded);
   foeHuman (surrender allowed); retreatOn: highest die that succeeds (default 4); drain (Talos's ichor: -3 a round) */
function initFight(c, st){
  const list = st.foes.map((x, i) => Object.assign({i, wd:0}, clone(x)));
  c.g.fight = {list, rnd:0, last:null, turn:st.first === 'foe' ? 'foe' : 'you', hits:0, kills:0, noRetreat:false, fx:{}};
  if(st.youWd != null) c.wd = Math.max(num(c.wd), st.youWd);
  if(st.youWdPrev) c.wd = Math.max(num(c.wd), num(F(c)._wdPrev));
  if(num(F(c).freeHits)){ c.g.fight.fx.free = num(F(c).freeHits) - 1; delete F(c).freeHits; c.g.fight.turn = 'you'; }
  if(F(c).asclepius){ c.g.fight.fx.shield = 1; delete F(c).asclepius; }
  if(F(c).aresOffNext){ F(c).aresOff = true; delete F(c).aresOffNext; c.g.fight.fx.aresBack = true; }
  F(c)._hurt = false; if(st.belly) c.g.fight.fx.belly = 1;
  const L = F(c)._last; if(L && (st.carry || (st.resume && L.sec === c.g.sec)) && L.names === st.foes.map(x => x.n).join('|')){ L.wd.forEach((w, i) => { if(list[i]){ list[i].wd = w; list[i].out = w >= 3 || (list.length > 1 && w >= 2 && list.some((y, j) => j !== i && L.wd[j] < 2)); } }); c.g.fight.hits = L.hits || 0; c.g.fight.fx.drained = L.drained || 0; if(st.rounds) c.g.fight.rnd = L.rnd || 0; }
  delete F(c)._last;
  if(st.drain && F(c).draining) c.g.fight.fx.draining = true;
}
function saveLast(c){ const f = c.g.fight, st = c.g.q[0]; if(!f || !st || st.t !== 'fight') return; F(c)._last = {sec:c.g.sec, names:st.foes.map(x => x.n).join('|'), wd:f.list.map(x => x.wd), hits:f.hits, drained:num(f.fx.drained), rnd:f.rnd}; }
const alive = f => f.list.filter(x => x.wd < 3 && !(x.out));
const curFoe = f => f.list.find(x => x.wd < 2 && !x.out) || f.list.find(x => x.wd < 3 && !x.out);
function foeMight(f, x){ const comp = f.list.filter(y => y !== x && y.wd < 2 && !y.out).length; return num(x.m) + comp; }
const allSW = (c, f) => num(c.wd) >= 2 && f.list.every(x => x.wd >= 2);
const bmod = (c, st, k) => { const bk = book(c); const r = bk && bk.fightMod ? bk.fightMod(c, st) : null; return r ? num(r[k]) : 0; };
function fightView(c, st){ const f = c.g.fight, x = curFoe(f), M = might(c, st) + num(st.mMod) + num(f.fx.mMod) + bmod(c, st, 'm'), P = prot(c, st) + num(st.pMod) + bmod(c, st, 'p');
  const box = y => `<div class="bfoe${y.wd >= 3 || y.out ? ' out' : ''}"><span class="bn">${esc(y.n)} <small>Might ${st.mob ? num(y.m) - f.kills : y === x ? foeMight(f, y) : num(y.m)}, Protection ${num(y.p)}${f.list.length > 1 && y === x ? ' · facing you' : ''}</small></span><span class="bv">${WD[Math.min(3, y.wd)]}</span></div>`;
  const me = `<div class="bfoe"><span class="bn">Might ${M}, Protection ${P}</span><span class="bv">${WD[num(c.wd)]}</span></div>`;
  const card = `<div class="bcard"><div class="bside"><div class="bhead">${f.list.length > 1 ? 'Your foes' : esc(f.list[0].n)}</div>${f.list.map(box).join('')}</div><div class="bvs">vs</div><div class="bside"><div class="bhead">Altheus</div>${me}<div class="hint">Honor ${num(c.hon)} · Shame ${num(c.sh)}</div></div></div>`;
  const head = `<div class="gfight"><p class="gfoe"><b>Combat</b>${f.rnd ? ` · round ${f.rnd}` : ''}${st.hits ? ` · hits ${f.hits} of ${st.hits[0]}` : ''}${st.rounds ? ` · ${Math.max(0, st.rounds[0] - f.rnd)} rounds left` : ''}</p>${card}${st.note ? `<p class="hint">${esc(st.note)}</p>` : ''}${f.last ? `<p class="hint">${esc(f.last)}</p>` : ''}`;
  const n1 = st.oneDie || (num(c.wd) >= 2 && !allSW(c, f));
  const spend = num(c.hon) > 0 ? `<div class="acts"><label class="fld" style="max-width:16em"><span>Honor to spend on this roll</span><input type="number" id="xspend" min="0" max="${num(c.hon)}" value="0" inputmode="numeric"></label></div>` : '';
  if(f.turn === 'you'){
    const opts = [];
    if(st.retreat && !f.noRetreat && num(c.wd) < 2 && !st.noRetreatNow) opts.push(`<button data-a="xretreat"><span>Retreat<br><small class="hint">1 Honor; one die, 1 to ${st.retreatOn || 4} succeeds (then 1 Shame)</small></span></button>`);
    if(st.surrender && num(c.wd) >= 2) opts.push(`<button data-a="xsurr"><span>Surrender<br><small class="hint">1 Shame; you lose your best weapon and armor</small></span></button>`);
    if(has(c, 'javelin') && !f.fx.jav && f.rnd === 0) opts.push(`<button data-a="xjav"><span>Throw the javelin first</span></button>`);
    if(has(c, 'white flower') && f.rnd === 0 && !f.fx.petal) opts.push(`<button data-a="xpetal"><span>Chew the white flower\u2019s petals<br><small class="hint">You give up your first strike; it takes three hits to move you from Seriously Wounded to Dead (once only)</small></span></button>`);
    if(has(c, 'twig') && !f.fx.twig) opts.push(`<button data-a="xtwig"><span>Cast the twig-spear (Might 6, once)</span></button>`);
    if(has(c, 'ruby amulet') && !F(c).ruby && f.rnd === 0) opts.push(`<button data-a="xruby" data-v="m"><span>Pray: ruby amulet on Might (+2)</span></button><button data-a="xruby" data-v="p"><span>Pray: ruby amulet on Protection (+2)</span></button>`);
    for(const [k, lab] of (st.extraFirst && f.rnd > 0) ? [] : (st.extra || [])) opts.push(`<button data-a="xextra" data-v="${esc(k)}"><span>${esc(lab)}</span></button>`);
    return `${head}${spend}${diceBtn('xatk', 'Your thrust', n1 ? 1 : 2, null, `${n1 ? 'One die (Seriously Wounded)' : 'Two dice'} + Might ${M}: ${x ? num(x.p) : '?'} or more hits`)}${opts.length ? `<div class="gopts">${opts.join('')}</div>` : ''}</div>`; }
  const fm = st.mob ? Math.max(0, num(x.m) - f.kills) : foeMight(f, x), fn1 = x.wd >= 2 && !allSW(c, f);
  return `${head}${spend}${diceBtn('xdef', `${x.n} strikes${st.attacks > 1 ? ` (attack ${num(f.fx.att) + 1} of ${st.attacks})` : ''}`, fn1 ? 1 : 2, null, `${fn1 ? 'One die' : 'Two dice'} + Might ${fm}: ${P} or more and you are hit`)}</div>`; }
function spent(c){ const el = typeof document !== 'undefined' && document.getElementById('xspend'); const v = Math.max(0, Math.min(num(c.hon), num(el ? el.value : c._spend))); if(v){ setHon(c, -v, 'spent in combat'); } c._spend = 0; return v; }
function hitRoll(n1, d, tot, need){ if(!n1){ const s = sum(d); if(s >= 11) return true; if(s <= 3) return false; return tot >= need; } if(d[0] === 1) return false; return tot >= need; }
function youStrike(c){ const st = c.g.q[0], f = c.g.fight; if(!st || st.t !== 'fight' || !f || f.turn !== 'you') return; const x = curFoe(f); if(!x) return;
  const n1 = st.oneDie || (num(c.wd) >= 2 && !allSW(c, f)), sp = spent(c), M = might(c, st) + num(st.mMod) + num(f.fx.mMod) + bmod(c, st, 'm') + sp, d = roll(n1 ? 1 : 2), tot = sum(d) + M;
  const P = st.belly && f.fx.belly ? st.belly : num(x.p) - (st.drain ? num(f.fx.drained) : 0);
  rec('Your thrust', d, 6, M, `${P} or more hits`); f.rnd++;
  const hit = hitRoll(n1, d, tot, P);
  f.last = `You roll ${d.join(' + ')} + ${M} = ${tot}: ${hit ? 'a hit' : 'a miss'}.`; say(c, f.last);
  if(hit) return foeHit(c, st, x);
  if(num(c.g.fight.fx.free) > 0){ c.g.fight.fx.free--; return endRound(c, st, 'you'); }
  endRound(c, st, 'foe'); }
function foeHit(c, st, x){ const f = c.g.fight; f.hits++;
  if(st.mob){ f.kills++; say(c, `One of them falls (${f.kills} of ${st.mob.kills}).`); if(f.kills >= st.mob.kills) return fightGo(c, st, st.mob.to); return endRound(c, st, 'foe'); }
  if(st.hits && f.hits >= st.hits[0]) return fightGo(c, st, st.hits[1]);
  if(st.each){ say(c, `${x.n} stops; the next takes its place (${f.hits} of ${st.hits[0]}).`); return endRound(c, st, 'foe'); }
  x.wd++; say(c, `${x.n} is ${WD[Math.min(3, x.wd)]}.`);
  if(x.wd >= 3){ x.out = true; if(!alive(f).length) return fightWin(c, st); }
  if(x.wd >= 2 && f.list.length > 1 && x.wd < 3) x.out = !f.list.every(y => y.wd >= 2 || y.out) ? false : x.out;
  if(st.atSW && f.list.every(y => y.wd >= 2)) return fightGo(c, st, st.atSW);
  if(st.atSW1 && x.wd >= 2) return fightGo(c, st, st.atSW1);
  if(num(c.g.fight.fx.free) > 0){ c.g.fight.fx.free--; return endRound(c, st, 'you'); }
  endRound(c, st, 'foe'); }
function foeStrike(c){ const st = c.g.q[0], f = c.g.fight; if(!st || st.t !== 'fight' || !f || f.turn !== 'foe') return; const x = curFoe(f); if(!x) return;
  const fn1 = x.wd >= 2 && !allSW(c, f), sp = spent(c), P = prot(c, st) + num(st.pMod) + bmod(c, st, 'p') + sp, fm = st.mob ? Math.max(0, num(x.m) - f.kills) : foeMight(f, x) - (st.drain ? num(f.fx.drained) : 0), d = roll(fn1 ? 1 : 2), tot = sum(d) + fm;
  rec(`${x.n} strikes`, d, 6, fm, `${P} or more hits you`);
  const hit = hitRoll(fn1, d, tot, P);
  f.last = `${x.n} rolls ${d.join(' + ')} + ${fm} = ${tot}: ${hit ? 'you are hit' : 'a miss'}.`; say(c, f.last);
  if(st.foeOnly) f.rnd++;
  if(hit){ if(f.fx.shield){ delete f.fx.shield; say(c, 'The healer god\u2019s water: this first hit does not wound you.'); }
    else if(num(c.wd) === 2 && num(F(c).swGuard) > 0){ F(c).swGuard = num(F(c).swGuard) - 1; say(c, `The white flower holds death off: ${F(c).swGuard ? 'one more hit' : 'the next hit'} and you are dead.`); }
    else if(st.endHit && test(c, 'rul:rEndHit=b')){ const bk = book(c); bk.fn.endu(c, {n:-st.endHit, why:'a blow'}, H); }
    else { wound(c, 1); F(c)._hurt = true; say(c, `You are ${WD[num(c.wd)]}.`); if(st.endHit){ const bk = book(c); if(bk.fn && bk.fn.endu) bk.fn.endu(c, {n:-st.endHit, why:'a blow'}, H); }
      if(st.swFlag && num(c.wd) >= 2) F(c)[st.swFlag] = true;
      if(st.youSW && num(c.wd) >= 2) return fightGo(c, st, st.youSW);
      if(num(c.wd) >= 3) return fightLose(c, st); } }
  if(st.drain && f.fx.draining){ f.fx.drained = num(f.fx.drained) + 3; if(num(x.m) - f.fx.drained <= 0 || num(x.p) - f.fx.drained <= 0) return fightGo(c, st, st.drain); }
  if(st.rounds && f.rnd >= st.rounds[0]) return fightGo(c, st, st.rounds[1]);
  if(st.attacks > 1){ f.fx.att = num(f.fx.att) + 1; if(f.fx.att < st.attacks) return; f.fx.att = 0; }
  endRound(c, st, st.foeOnly ? 'foe' : 'you'); }
function endRound(c, st, next){ const f = c.g.fight; f.turn = next; }
function fightCleanupKeep(c){ delete F(c).ruby; const f = c.g.fight; if(f && f.fx.aresBack) delete F(c).aresOff; c.g.fight = null; }
function fightCleanup(c, st, handover, to){ F(c)._wdPrev = num(c.wd); delete F(c).swGuard; const keep = st.keepWd || st.keepMe === true || (Array.isArray(st.keepMe) && st.keepMe.includes(String(to)));
  if(handover && keep){ /* the fight goes on elsewhere: wounds stand */ } else if(!F(c).plague && !F(c).woundFloor) c.wd = 0; else c.wd = Math.max(1, Math.min(num(c.wd), 1)); delete F(c).ruby; const f = c.g.fight; if(f && f.fx.aresBack) delete F(c).aresOff; c.g.fight = null; c.g.q.shift(); }
function fightWin(c, st){ if((!st.win || !st.win.length) && (st.atSW1 || st.atSW)) return fightGo(c, st, st.atSW1 || st.atSW); fightCleanup(c, st); markK(c, 'fight'); const s = clone(st.win || []); markWait(s); c.g.q.unshift(...s); if(shameCheck(c)) return; run(c); }
function fightGo(c, st, to){ saveLast(c); fightCleanup(c, st, true, to); markK(c, 'fight'); c.g.q.unshift({t:'goto', to:String(to), w:1}); run(c); }
function fightLose(c, st){ saveLast(c); c.g.fight = null; c.g.q.shift(); if(st.dieTo){ delete F(c)._last; c.wd = 3; c.g.q.unshift({t:'goto', to:String(st.dieTo), w:1}); return run(c); } if(st.dieNoZeus && !zeusLeft(c)){ delete F(c)._last; c.wd = 3; c.g.q.unshift({t:'goto', to:String(st.dieNoZeus), w:1}); return run(c); } if(st.noZeus || !st.zeus){ delete F(c)._last; return die(c, st.dieX || 'You are slain.', null); } die(c, st.dieX || 'You are slain.', st.zeus); }

/* ---------- views ---------- */
function stepView(c){
  const g = c.g, st = g.q[0];
  if(g.over){ return `<p class="gover ${g.over === 'win' ? 'won' : ''}">${esc(g.log[0] || '')}</p>${g.over !== 'win' ? recap(c) : ''}<div class="acts">${g.over !== 'win' ? '<button class="go big" data-a="xagain">Start again with a new Altheus</button>' : ''}<button data-a="xquit">Leave the guide</button></div>`; }
  if(!st) return '<p class="hint">Nothing to do here.</p>';
  switch(st.t){
    case 'choose': { const ok = st.o.map((o, i) => [o, i]).filter(([o]) => !o[2] || test(c, o[2]));
      return `${L(esc(st.q || 'What do you do?'), st.sub ? esc(st.sub) : '')}<div class="gopts">${ok.map(([o, i]) => `<button data-a="xchoose" data-v="${i}"><span>${esc(o[0])}</span>${o[3] ? `<b>${esc(o[3])}</b>` : ''}</button>`).join('')}</div>${hintBtn(c)}`; }
    case 'goto': return `<div class="gopts"><button data-a="xgoto"><span>Turn to ${esc(String(st.to))}</span></button></div>${hintBtn(c)}`;
    default: { const bk = book(c); if(bk.views && bk.views[st.t]) return bk.views[st.t](c, st, {L, diceBtn, esc, num, might, prot, H}); return '<p class="hint">Nothing to do here.</p>'; }
    case 'roll': return `${L(esc(st.q || 'Roll the dice'), st.hint ? esc(st.hint) : '')}${st.addSpend && num(c.hon) > 0 ? `<div class="acts"><label class="fld" style="max-width:16em"><span>Honor to spend on this roll</span><input type="number" id="xspend" min="0" max="${num(c.hon)}" value="0" inputmode="numeric"></label></div>` : ''}${diceBtn('xroll', `Roll ${st.n || 2} ${(st.n || 2) === 1 ? 'die' : 'dice'}`, st.n || 2)}`;
    case 'fight': return c.g.fight ? fightView(c, st) : '';
    case 'zeus': return `${L('Pray to Zeus?', `Olympian Zeus hears a prayer once in an adventure${num(F(c).zeusExtra) ? ` (you may call on him ${num(F(c).zeusExtra)} more time${num(F(c).zeusExtra) > 1 ? 's' : ''} as well)` : ''}. He will raise you, with all you carry, Shame 0 and Honor 1, at paragraph ${esc(c.g.zeus)}.`)}<div class="gopts"><button class="go" data-a="xzeus"><span>Pray to Zeus</span></button><button data-a="xnozeus"><span>Let death take you</span></button></div>`;
    case 'num': return `${L(esc(st.q), st.hint ? esc(st.hint) : '')}<div class="acts"><input type="number" inputmode="numeric" id="xnum" min="${st.min||0}" max="${st.max||999}" style="max-width:9em"><button class="go big" data-a="xnum">${esc(st.btn || 'OK')}</button></div>`;
    case 'pick': return `${L(esc(st.q || 'Choose'))}<div class="gopts">${(st.o || []).map((x, i) => `<button data-a="xpick" data-v="${i}"><span>${esc(x[0])}</span></button>`).join('')}</div>`;
    case 'aid': return `${L(esc(st.q || `Your patron offers aid`), `${st.cost ? `It costs ${esc(String(st.cost))} Honor` : ''}${st.dice ? 'A die decides what it costs' : ''}. If you cannot pay it, you lose 1 Honor.`)}<div class="gopts">${st.dice ? diceBtn('xaid', 'Roll for the cost', 1) : `<button data-a="xaid"><span>Pay ${esc(String(st.cost))} Honor</span></button>`}<button data-a="xnoaid"><span>${esc(st.noLabel || 'Do without it')}</span></button></div>`;
    case 'race': return book(c).fn.raceView(c, st, {L, diceBtn, esc, num});
  }
  return '';
}
function hintBtn(c){ const bk = book(c); const ex = bk && bk.extraBtn ? bk.extraBtn(c) : ''; if(!bk || num(c.wd) >= 3 || !(bk.italic || []).includes(String(c.g.sec))) return ex;
  return `<p class="hint" style="margin-top:10px">This paragraph's number is printed in italics: you may take a hint.</p><div class="gopts"><button data-a="xhint"><span>Take a hint (turn to ${num(c.g.sec) + 20})</span></button></div>${ex}`; }
const SNAPS = 6;
function snapTake(c, id){ const g = c.g; if(!g) return; const Ls = g.snaps || [];
  if(Ls.length && Ls[Ls.length-1].sec === String(id) && Ls[Ls.length-1].n === (c.path||[]).length) return;
  const d = JSON.stringify(c, (k, v) => (k === 'maps' || k === 'snaps') ? undefined : v);
  Ls.push({sec:String(id), n:(c.path||[]).length, d}); g.snaps = Ls.slice(-SNAPS); }
function snapBack(c, i){ const g = c.g, Ls = (g && g.snaps) || [], x = Ls[num(i)]; if(!x) return false; const keep = Ls.slice(0, num(i)), maps = c.maps, d = JSON.parse(x.d);
  for(const k of Object.keys(c)) if(k !== 'maps') delete c[k]; Object.assign(c, d); c.maps = maps; c.g.snaps = keep; say(c, `You go back to paragraph ${x.sec} and try again.`); enter(c, x.sec); return true; }
function recap(c){ const g = c.g, Ls = (g.snaps || []).map((x, i) => Object.assign({i}, x)).reverse(), ev = g.log.slice(0, 10).reverse();
  return `<div class="grecap"><h4>How it happened</h4><ol class="glast">${ev.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
  ${Ls.length ? `<h4>Go back and try again</h4><p class="hint">Back to where you stood as you arrived; the dice fall afresh.</p><div class="gopts">${Ls.map((x, j) => `<button data-a="xrewind" data-v="${x.i}"><span>${j === 0 ? 'Try paragraph ' + esc(x.sec) + ' again' : 'Back to paragraph ' + esc(x.sec)}</span></button>`).join('')}</div>` : ''}</div>`; }
function rulingsPanel(c){ const R = (book(c) || B()[keyFor(c)] || {}).rulings || []; if(!R.length) return ''; const cur = (F(c).rul || {});
  return `<details class="grules"><summary>Rulings (${R.length}): where the book can be read two ways</summary>${R.map(r => { const v = cur[r.k] || 'a'; return `<div class="grule"><p class="gq" style="font-size:16px">${esc(r.q)}</p>${r.why ? `<p class="hint">${esc(r.why)}</p>` : ''}<div class="chips">${['a','b'].map(o => `<button class="chip${v === o ? ' on' : ''}" data-a="xrule" data-v="${r.k}:${o}" aria-pressed="${v === o}">${esc(r[o])}</button>`).join('')}</div></div>`; }).join('')}</details>`; }
const busy = c => !c.g || c.g.over || c.g.fight || (c.g.q[0] && !['choose','goto'].includes(c.g.q[0].t));
function sheet(c){ const w = wield(c), W = weap(c), A_ = arm(c), wo = worn(c);
  const gods = Object.entries(c.gods || {}).filter(([, v]) => v !== 'N').map(([g, v]) => `${g} (${v === 'F' ? 'Favor' : 'Disfavor'})`);
  const rows = [['Might', `${might(c)} (natural ${num(c.mN)}${F(c).ares && !F(c).aresOff ? ' + 2 from Ares' : ''}${w ? ` + ${w.n} ${num(w.m)}` : ''})`], ['Protection', `${prot(c)}`], ['Honor', `${num(c.hon)}${F(c).honLock ? ' (locked at 0)' : ''}`], ['Shame', num(c.sh)],
    ['Wound Record', WD[num(c.wd)] + (F(c).plague ? ' (the plague: Wounded until Athens)' : '')], ['Patron', patron(c) || 'none yet'], ['The gods', gods.join(', ') || 'Neutral'], ['Zeus', zeusLeft(c) ? `a prayer left${num(F(c).zeusExtra) ? ` (+${F(c).zeusExtra} more)` : ''}${num(F(c).ringZeus) ? ' (and the ring of Hephaestus)' : ''}` : 'already called on'],
    ...((book(c) || {}).sheetRows ? book(c).sheetRows(c) : []),
    ['Weapons', W.map(x => `${esc(x.n)} ${x.m}/${x.p}`).join(', ') || 'none'], ['Armor', A_.map(x => `${esc(x.n)} ${x.m}/${x.p}${wo.includes(x) ? '' : ' (spare)'}`).join(', ') || 'none'], ['Possessions', inv(c).map(esc).join(', ') || 'nothing']];
  const acts = [];
  if(c.g && !c.g.over && !busy(c)){
    W.filter(x => x !== w).forEach(x => acts.push(`<button data-a="xwield" data-v="${esc(x.n)}">Fight with the ${esc(x.n)}</button>`));
    if(zeusLeft(c)) acts.push(`<button data-a="xzpray" data-v="hon">Pray to Zeus: gain 1 to 6 Honor</button>${num(c.hon) === 0 ? '<button data-a="xzpray" data-v="lock">Pray to Zeus: Honor back to 1</button>' : ''}${Object.values(c.gods || {}).some(v => v !== 'N') ? '<button data-a="xzpray" data-v="gods">Pray to Zeus: every god back to Neutral</button>' : ''}`);
    if(has(c, 'onyx brooch') && !F(c).broochUsed && num(c.hon) >= 10) acts.push(`<button data-a="xbrooch">Sacrifice 10 Honor to Zeus (the onyx brooch)</button>`);
    if(F(c).heraZeusAfter6 && num(c.hon) >= 6) acts.push(`<button data-a="xhera">Sacrifice 6 Honor to Hera (Zeus will hear you one extra time)</button>`);
  }
  return `<details class="gstat"${c.g && c.g.sec === 'start' ? ' open' : ''}><summary>Your Chronicle Sheet</summary><div class="gsum">${rows.map(([k, v]) => `<div class="crow"><span class="ck">${esc(k)}</span><span class="cv">${v}</span></div>`).join('')}</div>${acts.length ? `<div class="acts">${acts.join('')}</div>` : ''}</details>`; }
function card(c){
  /* the same Altheus goes from book to book: a game left in another book is closed when this one is opened */
  if(c.g && keyFor(c) && c.g.book !== keyFor(c)) c.g = null;
  const key = c.g ? c.g.book : keyFor(c), bk = B()[key]; if(!bk) return '';
  const map = api.mapView ? api.mapView(c, key) : '';
  if(!c.g){ const pk = prevKey(key), cc = canCarry(c, key), k = c.carry || {};
    const carryL = cc ? L('Altheus, as you left him at the end of ' + esc(B()[pk].title), `Honor ${k.hon}, Shame ${k.sh}, patron ${esc(k.patron || 'none')}; ${esc([...(k.weap || []).map(w => w.n), ...(k.arm || []).map(a => a.n)].join(', ') || 'no arms')}${(k.inv || []).length ? '; ' + esc(k.inv.join(', ')) : ''}. Your wounds are healed and Zeus may be called on once more in this adventure.`) : '';
    const freshL = pk ? L('A new Altheus', cc ? 'Start this book afresh: the book sets your Honor, Shame, arms and the gods in its first paragraphs.' : 'You have not finished ' + esc(B()[pk].title) + ' with this hero, so the book sets your Honor, Shame, arms and the gods in its first paragraphs.') : L('Altheus of Troezen', 'Might 4, Protection 10, Honor 7, Shame 0, a club (Might 1) and your mother\u2019s gem. Every Altheus begins the same; your patron god is chosen in the story.');
    return `<section class="pn guide"><h2>Guided play</h2>${api.cover ? api.cover(key) : ''}${carryL}${freshL}<div class="acts">${cc ? '<button class="go big" data-a="xcarry">Carry on as this Altheus</button>' : ''}<button class="${cc ? '' : 'go big'}" data-a="xstart">${pk ? (cc ? 'Begin with a new Altheus' : 'Begin the adventure') : 'Begin the adventure'}</button></div>${map}${rulingsPanel(c)}</section>`; }
  const g = c.g, ss = g.sec === 'start' ? 'Before you begin' : 'Paragraph ' + esc(String(g.sec));
  return `<section class="pn guide"><div class="ghd"><h2>${ss}</h2><span class="ghl">${Object.keys(((c.maps||{})[g.book]||{n:{}}).n).length > 1 ? '<button class="link" data-a="gtomap">Map</button>' : ''}${api.pdfOpen && api.pdfOpen() ? '' : '<button class="link" data-a="gpage">Show your book</button>'}</span></div>
  <div class="gstep">${stepView(c)}</div>${api.lastRoll ? api.lastRoll() : ''}
  ${g.log.length ? `<ol class="grecent">${g.log.slice(0, 3).map(l => `<li>${esc(l)}</li>`).join('')}</ol>` : ''}
  ${sheet(c)}${map}${rulingsPanel(c)}
  <details class="glog"><summary>What happened (${g.log.length})</summary><ol>${g.log.slice().reverse().map(l => `<li>${esc(l)}</li>`).join('')}</ol></details></section>`;
}

/* ---------- actions ---------- */
const cur = c => c.g && c.g.q[0];
const nxt = (c, steps) => { c.g.q.shift(); const s = clone(steps || []); markWait(s); c.g.q.unshift(...s); run(c); };
/* a prayer to Zeus: the book's own, then any extra ones, then a ring that asks another god to pass the prayer on (refused on a 6) */
function useZeus(c){ if(!F(c).zeusUsed){ F(c).zeusUsed = true; return true; } if(num(F(c).zeusExtra) > 0){ F(c).zeusExtra = num(F(c).zeusExtra) - 1; return true; }
  if(num(F(c).ringZeus) > 0){ F(c).ringZeus = num(F(c).ringZeus) - 1; const d = roll(1); rec('Hephaestus passes on your prayer?', d, 6, 0, '6: he refuses'); if(d[0] === 6){ say(c, 'You roll 6: Hephaestus refuses to pass on your prayer to Zeus.'); return false; } say(c, `You roll ${d[0]}: Hephaestus passes on your prayer.`); return true; } return false; }
const Acts = {
  xstart(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g) return; newHero(c, bk); if(!c.name || c.name === 'New hero') c.name = 'Altheus'; start(c, key); },
  /* carry on with the Altheus who won the last book: Honor, Shame, arms, armor, possessions and the gods as they stood; wounds healed, Zeus may be called once more */
  xcarry(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g || !canCarry(c, key)) return; const k = c.carry;
    c.mN = 4; c.pN = 10; c.hon = k.hon; c.sh = k.sh; c.wd = 0; c.weap = clone(k.weap); c.arm = clone(k.arm); c.inv = clone(k.inv); c.gods = clone(k.gods); c.patron = k.patron; c.wield = k.wield;
    start(c, key, null, true); },
  xchoose(c, i){ const st = cur(c); if(!st || st.t !== 'choose') return; const o = st.o[num(i)]; if(!o || (o[2] && !test(c, o[2]))) return; nxt(c, o[1]); },
  xgoto(c){ const st = cur(c); if(!st || st.t !== 'goto') return; st.go = 1; run(c); },
  xhint(c){ const bk = book(c); if(!c.g || c.g.over || c.g.fight || num(c.wd) >= 3 || !(bk.italic || []).includes(String(c.g.sec))) return; F(c).hintFrom = c.g.sec; say(c, 'You take a hint.'); enter(c, String(num(c.g.sec) + 20)); },
  xroll(c){ if(cur(c) && cur(c).addSpend) F(c)._spent = spent(c); rollDo(c); },
  xatk(c){ youStrike(c); },
  xdef(c){ foeStrike(c); },
  xretreat(c){ const st = cur(c), f = c.g && c.g.fight; if(!st || !f || !st.retreat || f.noRetreat || num(c.wd) >= 2) return; setHon(c, -1, 'trying to retreat'); const d = roll(1); rec('Retreat', d, 6, 0, `1 to ${st.retreatOn || 4} succeeds`);
    if(d[0] <= (st.retreatOn || 4)){ say(c, `You roll ${d[0]}: you get away.`); if(!st.retreatNoSh) setSh(c, 1, 'retreating'); return fightGo(c, st, st.retreat); }
    f.noRetreat = true; f.last = `You roll ${d[0]}: you cannot get away, and must fight on.`; say(c, f.last); f.turn = 'foe'; },
  xsurr(c){ const st = cur(c), f = c.g && c.g.fight; if(!st || !f || !st.surrender || num(c.wd) < 2) return; if(!st.surrRaw){ setSh(c, 1, 'surrendering'); if(!st.noStrip) stripAll(c, {k:'best'}); } fightGo(c, st, st.surrender); },
  xjav(c){ const st = cur(c), f = c.g && c.g.fight; if(!f || f.fx.jav || !has(c, 'javelin')) return; f.fx.jav = 1; const x = curFoe(f), d = roll(2), M = num(c.mN) + 1, tot = sum(d) + M; rec('The javelin', d, 6, M, `${num(x.p)} or more hits`);
    const hit = hitRoll(false, d, tot, num(x.p)); f.last = `You cast the javelin: ${tot}, ${hit ? 'a hit' : 'a miss'}. You still have the first thrust.`; say(c, f.last); if(hit){ if(st.hits){ f.hits++; if(f.hits >= st.hits[0]) return fightGo(c, st, st.hits[1]); return; } x.wd++; say(c, `${x.n} is ${WD[Math.min(3, x.wd)]}.`); if(x.wd >= 3){ x.out = true; if(!alive(f).length) return fightWin(c, st); } if(st.atSW && f.list.every(y => y.wd >= 2)) return fightGo(c, st, st.atSW); if(st.atSW1 && x.wd >= 2) return fightGo(c, st, st.atSW1); } },
  xtwig(c){ const st = cur(c), f = c.g && c.g.fight; if(!f || f.fx.twig || !has(c, 'twig') || f.turn !== 'you') return; f.fx.twig = 1; inv(c).splice(inv(c).findIndex(x => nk(x) === 'twig'), 1);
    const x = curFoe(f), d = roll(2), M = num(c.mN) + 6, tot = sum(d) + M; rec('The twig-spear', d, 6, M, `${num(x.p)} or more hits`); f.rnd++;
    const hit = hitRoll(false, d, tot, num(x.p)); f.last = `The twig becomes a great spear: ${tot}, ${hit ? 'a hit' : 'a miss'}; then it is only a twig again.`; say(c, f.last); if(hit) return foeHit(c, st, x); endRound(c, st, 'foe'); },
  xpetal(c){ const f = c.g && c.g.fight; if(!f || f.fx.petal || !has(c, 'white flower') || f.turn !== 'you' || f.rnd > 0) return; f.fx.petal = 1; inv(c).splice(inv(c).findIndex(x => nk(x) === nk('white flower')), 1); F(c).swGuard = 2; f.last = 'You chew the petals of the white flower; your foe strikes first.'; say(c, f.last); f.turn = 'foe'; },
  xruby(c, v){ const f = c.g && c.g.fight; if(!f || !has(c, 'ruby amulet') || F(c).ruby) return; F(c).ruby = v === 'p' ? 'p' : 'm'; say(c, `You pray, and the ruby amulet adds 2 to your ${v === 'p' ? 'Protection' : 'Might'} for this fight; your foe strikes first.`); f.turn = 'foe'; },
  xextra(c, v){ const st = cur(c), bk = book(c); if(!st || !c.g.fight || !(st.extra || []).some(e => e[0] === v) || c.g.fight.turn !== 'you') return; if(st.extraFirst && c.g.fight.rnd > 0) return; saveLast(c); const r = bk.fn[v](c, st, H); if(Array.isArray(r)){ fightCleanupKeep(c); nxt(c, r); } else delete F(c)._last; },
  xzeus(c){ const st = cur(c); if(!st || st.t !== 'zeus' || !zeusLeft(c)) return; if(!useZeus(c)){ c.g.q = []; return finish(c, 'dead', 'Zeus never hears your prayer.'); } c.wd = 0; c.sh = 0; c.hon = Math.max(1, Math.min(1, num(c.hon))); c.hon = 1; F(c).honLock = false; say(c, 'Olympian Zeus hears you: you live again, with Shame 0 and Honor 1.'); const to = c.g.zeus; c.g.zeus = null; c.g.q = []; enter(c, to); },
  xnozeus(c){ const st = cur(c); if(!st || st.t !== 'zeus') return; c.g.q = []; finish(c, 'dead', 'Altheus is dead.'); },
  xzpray(c, v){ if(!c.g || busy(c) || !zeusLeft(c)) return; if(!useZeus(c)) return;
    if(v === 'hon'){ const d = roll(1); rec('Zeus', d, 6, 0, 'Honor'); F(c).honLock = false; setHon(c, d[0], 'the gift of Zeus'); }
    else if(v === 'lock'){ F(c).honLock = false; c.hon = Math.max(1, num(c.hon)); say(c, 'Zeus restores your Honor to 1, and it may rise again.'); }
    else { c.gods = {}; say(c, 'Zeus sets every god back to Neutral.'); } },
  xhera(c){ if(!c.g || busy(c) || !F(c).heraZeusAfter6 || num(c.hon) < 6) return; delete F(c).heraZeusAfter6; setHon(c, -6, 'sacrificed to Hera'); F(c).zeusExtra = num(F(c).zeusExtra) + 1; say(c, 'Hera will entreat Zeus for you: he will hear you one extra time.'); },
  xbrooch(c){ if(!c.g || busy(c) || !has(c, 'onyx brooch') || F(c).broochUsed || num(c.hon) < 10) return; F(c).broochUsed = true; setHon(c, -10, 'sacrificed to Zeus'); F(c).zeusExtra = num(F(c).zeusExtra) + 1; say(c, 'Zeus will listen to you one extra time.'); },
  xaid(c){ const st = cur(c); if(!st || st.t !== 'aid') return; let cost = num(st.cost);
    if(st.dice){ const d = roll(1); rec('The cost', d, 6, 0, ''); cost = st.dice === 'half' ? Math.ceil(d[0] / 2) + 1 : st.dice === 'third' ? Math.ceil(d[0] / 2) : d[0]; if(F(c).heraSpite && patron(c) === 'Hera'){ const h = roll(1); rec('Hera\u2019s spite', h, 6, 0, '1 to 3: she will not help'); if(h[0] <= 3){ setHon(c, -2, 'Hera\u2019s spite'); return nxt(c, st.n); } } say(c, `The god asks ${cost} Honor.`); }
    if(num(c.hon) < cost){ setHon(c, -1, 'you cannot pay'); return nxt(c, st.n); }
    setHon(c, -cost, 'for the god\u2019s aid'); nxt(c, st.y); },
  xnoaid(c){ const st = cur(c); if(!st || st.t !== 'aid') return; if(st.noCost !== 0) setHon(c, -(st.noCost == null ? 1 : st.noCost), 'refusing the god'); nxt(c, st.n); },
  xpick(c, i){ const st = cur(c); if(!st || st.t !== 'pick') return; const x = st.o[num(i)]; if(!x) return; nxt(c, x[1]); },
  xnum(c){ const st = cur(c); if(!st || st.t !== 'num') return; const el = typeof document !== 'undefined' && document.getElementById('xnum'); const raw = el ? el.value : c._num, v = num(raw); if(raw === '' || raw == null || v < num(st.min) || (st.max && v > st.max)) return; F(c)[st.k] = v; nxt(c, []); },
  xrace(c, v){ const bk = book(c); bk.fn.raceAct(c, v, H); },
  xbook(c, v){ const bk = book(c); if(c.g && bk.fn && bk.fn.bookAct) bk.fn.bookAct(c, String(v), H); },
  xwield(c, v){ if(!c.g || busy(c)) return; const w = weap(c).find(x => x.n === v); if(!w) return; c.wield = w.n; say(c, `You will fight with the ${w.n}.`); },
  xrule(c, v){ const [k, o] = String(v).split(':'); const R = (book(c) || B()[keyFor(c)] || {}).rulings || []; if(!R.some(r => r.k === k) || !['a','b'].includes(o)) return; const f = F(c); f.rul = f.rul || {}; f.rul[k] = o; if(c.g) say(c, `Ruling: ${R.find(r => r.k === k)[o]}.`); },
  xrewind(c, i){ if(!c.g || !c.g.over) return; snapBack(c, i); },
  xagain(c){ c.g = null; },
  xquit(c){ c.g = null; }
};
return {card, A:Acts, keyFor, start, enter, run, test, stepView, might, prot,
  label:c => ({l:c.g ? c.g.sec : '', n:'', wm:false}),
  pageFor:(c, np) => { const key = c.g ? c.g.book : keyFor(c), bk = B()[key]; if(!bk || !bk.pdfPage) return 1; return bk.pdfPage(c.g ? c.g.sec : 'start', np); }};
};
