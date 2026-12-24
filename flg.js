/* Guided play for Fabled Lands (Dave Morris and Jamie Thomson). An open world: abilities and Rank, Stamina and Defense,
   possessions (12 at most), codewords, the boxes ticked in sections, titles, blessings, a god, a resurrection deal,
   diseases and poisons, town houses, money in the bank, investments, ships with crews and cargo, markets.
   Every roll waits for a tap. Book files (books/fl1.js ...) hold the mechanics of each section; no text from the books
   is reproduced here. */
window.FLG = function(api){
const {esc, rnd, num, rec} = api;
const B = () => window.BOOKS || {};
const book = c => c.g && B()[c.g.book];
const clone = o => JSON.parse(JSON.stringify(o));
const norm = s => String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const say = (c, t) => { c.g.log.unshift(t); c.g.log = c.g.log.slice(0, 80); };
const d6 = () => rnd(6), roll = n => Array.from({length:n}, d6), sum = a => a.reduce((x, y) => x + y, 0);
const AB = ['CHARISMA','COMBAT','MAGIC','SANCTITY','SCOUTING','THIEVERY'];
const ABN = {CHARISMA:'Charisma', COMBAT:'Combat', MAGIC:'Magic', SANCTITY:'Sanctity', SCOUTING:'Scouting', THIEVERY:'Thievery'};
const PROF = {Priest:[4,2,3,6,4,2], Mage:[2,2,6,1,5,3], Rogue:[5,4,4,1,2,6], Troubadour:[6,3,4,3,2,4], Warrior:[3,6,2,4,3,2], Wayfarer:[2,5,2,3,6,4]};
const TITLE = ['Outcast','Commoner','Guildmember','Master','Gentleman','Baron','Count','Earl','Marquis','Duke'];
const SHIPS = {Barque:1, Brigantine:2, Galleon:3};
const CREW = ['poor','average','good','excellent'];
const NAMES = ['Aldric the Bold', 'Brannoc Greycloak', 'Kestrel Swiftfoot', 'Mirela the Wise', 'Tavish Ironhand', 'Sorcha Moonbrook', 'Edric of the Isles', 'Lysandra Stormcall', 'Corwin Ashvale', 'Nessa Thornwood', 'Garan the Wanderer', 'Ilse Brightwater'];
const IDLE = [[5,2],[3,6],[4,1],[6,3],[2,5],[1,4]];
const PIPS = {1:[[50,50]],2:[[29,29],[71,71]],3:[[28,28],[50,50],[72,72]],4:[[29,29],[71,29],[29,71],[71,71]],5:[[28,28],[72,28],[50,50],[28,72],[72,72]],6:[[30,26],[70,26],[30,50],[70,50],[30,74],[70,74]]};
const dieFace = v => `<svg class="die idle" viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="22" class="ds"/><rect x="4" y="4" width="92" height="84" rx="22" class="db"/>${PIPS[v].map(([x,y])=>`<circle cx="${x}" cy="${y-3}" r="8.5" class="pip"/>`).join('')}</svg>`;
function diceBtn(a, label, n, v, hint){ const k = Math.max(1, n||2), faces = []; for(let i=0;i<k;i++) faces.push(dieFace(IDLE[(label.length+i)%6][i%2]));
  return `<button class="dicebtn" data-a="${a}"${v!=null?` data-v="${esc(v)}"`:''} data-n="${k}"><span class="dtray">${faces.join('')}</span><span class="dlab">${esc(label)}</span><span class="dhint">${esc(hint || `Tap to roll ${k} ${k===1?'die':'dice'}`)}</span></button>`; }
const L = (t, sub) => `<p class="gq">${t}</p>${sub ? `<p class="hint" style="margin-top:4px">${sub}</p>` : ''}`;
const sgn = v => (num(v) >= 0 ? '+' : '−') + Math.abs(num(v));

/* ---------- the hero ---------- */
const F = c => (c.sf = c.sf || {});
const inv = c => (c.inv = c.inv || []);
const cws = c => (c.cw = c.cw || []);
const nk = s => norm(s);
const iname = s => String(s).replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s*x\s*\d+$/, '').trim();
const inList = (Ls, n) => { const k = nk(n); let i = Ls.findIndex(x => nk(x) === k); if(i < 0) i = Ls.findIndex(x => nk(iname(x)) === nk(iname(n))); return i; };
const has = (c, n) => inList(inv(c), n) >= 0;
const hasCw = (c, w) => cws(c).some(x => nk(x) === nk(w));
/* an item's bonuses, from its name: "trident (COMBAT +1)", "chain mail (Defense +3)" */
const bonusOf = s => { const o = {}; for(const m of String(s).matchAll(/\b(CHARISMA|COMBAT|MAGIC|SANCTITY|SCOUTING|THIEVERY|Defen[cs]e)\s*\+\s*(\d+)/gi)){ const k = m[1].toUpperCase().startsWith('DEFEN') ? 'DEF' : m[1].toUpperCase(); o[k] = Math.max(o[k] || 0, +m[2]); } return o; };
const best = (c, k) => Math.max(0, ...inv(c).map(x => bonusOf(x)[k] || 0));
const ills = c => (c.ills = c.ills || []);
const illMod = (c, k) => ills(c).reduce((a, x) => a + num((x.m || {})[k]), 0);
const base = (c, k) => num((c.ab || {})[k]);
const eff = (c, k) => Math.max(1, Math.min(99, base(c, k) + best(c, k) + illMod(c, k)));
const defense = c => eff(c, 'COMBAT') + num(c.rank) + best(c, 'DEF') + num(F(c).defAdd);
const blessed = (c, b) => (c.bless || []).some(x => nk(x) === nk(b));
const unbless = (c, b) => { c.bless = (c.bless || []).filter(x => nk(x) !== nk(b)); };
const mapOf = (c, key) => { c.maps = c.maps || {}; return c.maps[key] = c.maps[key] || {n:{}, e:{}}; };
const mark = (c, txt) => { if(!c.g || !c.g.sec || c.g.sec === 'start') return; const M = mapOf(c, c.g.book), s = c.g.sec, n = M.n[s] = M.n[s] || {v:0, notes:[]}; if(!n.notes.includes(txt)){ n.notes.push(txt); n.notes = n.notes.slice(-5); } };
function markK(c, k){ if(!c.g || !c.g.sec || c.g.sec === 'start') return; const M = mapOf(c, c.g.book), s = c.g.sec, n = M.n[s] = M.n[s] || {v:0, notes:[]}; n.k = n.k || {}; n.k[k] = 1; }
const ticks = (c, sec) => { c.ticks = c.ticks || {}; const T = c.ticks[c.g.book] = c.ticks[c.g.book] || {}; return num(T[sec || c.g.sec]); };
const ships = c => (c.ships = c.ships || []);
const aboard = c => ships(c).find(s => s.id === F(c).aboard);
const shipsAt = (c, port) => ships(c).filter(s => s.port === port);
const cargoN = s => (s.cargo || []).length;
function chgStam(c, n, o){ o = o || {}; const b = num(c.end); let v = b + n; if(n > 0 && !o.over) v = Math.min(v, Math.max(b, num(c.endI))); c.end = Math.max(0, v); if(c.end !== b) say(c, `Stamina ${b} → ${c.end}${o.why ? ' · ' + o.why : ''}.`); else if(n > 0) say(c, `Your Stamina is already at its full ${b}.`); }
const dead = c => num(c.end) <= 0;
const rul = (c, k) => ((F(c).rul || {})[k]) || 'a';
const foes = c => (c.g.foes = c.g.foes || {});

/* conditions: cw:Name, has:item, prof:Warrior, title:Name, bless:COMBAT, god:Tyrnai, god (any), res, ill (any), ill:Name,
   ship (any), shipHere, house:City, ticked, ticks>=N, f:flag, rank>=N, gold>=N, end<N, cargo>=N, !x, a|b, [and] */
function test(c, t){
  if(Array.isArray(t)) return t.every(x => test(c, x));
  if(typeof t === 'function') return !!t(c);
  t = String(t); if(t[0] === '!') return !test(c, t.slice(1));
  if(t.includes('|')) return t.split('|').some(x => test(c, x));
  let m;
  if((m = t.match(/^cw:(.+)$/))) return hasCw(c, m[1]);
  if((m = t.match(/^has:(.+)$/))) return has(c, m[1]);
  if((m = t.match(/^prof:(.+)$/))) return m[1].split('/').some(p => nk(c.prof) === nk(p));
  if((m = t.match(/^title:(.+)$/))) return (c.titles || []).some(x => nk(x) === nk(m[1]));
  if((m = t.match(/^bless:(.+)$/))) return blessed(c, m[1]);
  if(t === 'god') return !!c.god;
  if((m = t.match(/^god:(.+)$/))) return nk(c.god) === nk(m[1]);
  if(t === 'res') return !!(c.res && c.res.sec);
  if(t === 'ill') return ills(c).length > 0;
  if((m = t.match(/^ill:(.+)$/))) return ills(c).some(x => nk(x.n) === nk(m[1]));
  if(t === 'ship') return ships(c).length > 0;
  if(t === 'shipHere') return shipsAt(c, (book(c) || {}).portOf ? book(c).portOf[c.g.sec] : null).length > 0;
  if(t === 'aboard') return !!aboard(c);
  if((m = t.match(/^house:(.+)$/))) return !!((c.houses || {})[m[1]]);
  if(t === 'ticked') return ticks(c) > 0;
  if((m = t.match(/^f:([^=]+)$/))) return !!F(c)[m[1]];
  if((m = t.match(/^f:([^=]+)=(.+)$/))) return String(F(c)[m[1]]) === m[2];
  if((m = t.match(/^seen:(.+)$/))) return !!(((c.maps||{})[c.g.book]||{n:{}}).n[m[1]]);
  if((m = t.match(/^rul:(\w+)=(\w)$/))) return rul(c, m[1]) === m[2];
  if((m = t.match(/^(rank|gold|end|endI|ticks|cargo|bank|n:\w+|[A-Z]+)(>=|<=|>|<|=)(-?\d+)$/))){
    const k = m[1]; const v = k === 'ticks' ? ticks(c) : k === 'cargo' ? (aboard(c) ? cargoN(aboard(c)) : 0) : k === 'bank' ? num(c.bank) : k.startsWith('n:') ? num(F(c)[k.slice(2)]) : AB.includes(k) ? eff(c, k) : num(c[k]);
    const n = +m[3]; return m[2]==='>=' ? v>=n : m[2]==='<=' ? v<=n : m[2]==='>' ? v>n : m[2]==='<' ? v<n : v===n; }
  const bk = book(c) || {}; if(bk.test){ const r = bk.test(c, t); if(r !== undefined) return !!r; }
  return false;
}

/* ---------- sections ---------- */
function keyFor(c){ const b = B(), n = norm(c.book); if(!n) return null; for(const k in b){ if(b[k].sys !== 'fl') continue; const t = norm(b[k].title); if(t && (n === t || n.includes(t) || t.includes(n))) return k; } return null; }
function start(c, key, at){
  const bk = B()[key];
  c.g = {book:key, sec:null, q:[], log:[], over:null, foes:{}};
  c.path = c.path || []; F(c);
  if(bk.begin) bk.begin(c);
  enter(c, at || bk.start);
}
function markWait(a){ if(!Array.isArray(a)) return; for(const x of a){ if(!x || typeof x !== 'object') continue;
  if(x.t === 'goto'){ if(/^\d+$/.test(String(x.to))) x.w = 1; continue; }
  if(x.t === 'choose'){ for(const o of x.o || []) if(Array.isArray(o[1])) markWait(o[1].filter(y => y && y.t !== 'goto')); continue; }
  for(const k of ['y','n','yes','no','win','lose','then','after','ok','fail']) if(Array.isArray(x[k])) markWait(x[k]);
  if(Array.isArray(x.tbl)) for(const r of x.tbl) markWait(r[2]); } }
function enter(c, id){
  const bk = book(c), sec = bk.S[id];
  if(typeof globalThis.__enterHook === 'function') globalThis.__enterHook(id);
  if(!sec){ say(c, `Section ${id} is missing from the guide. Tell Claude about it.`); c.g.q = []; return; }
  const from = c.g.sec;
  if(id !== 'start' && num(c.end) > 0) snapTake(c, id);
  if(from !== id) c.g.prev = from;
  if(bk.onEnter) bk.onEnter(c, String(id), from);
  c.g.sec = id; c.g.fight = null; c.g.ab = null; c.g.foes = {};
  if(id !== 'start'){ c.path.push(id); c.path = c.path.slice(-400); }
  { const M = mapOf(c, c.g.book); if(!M.n[id]){ M.k = num(M.k) + 1; M.n[id] = {v:0, notes:[], o:M.k}; } M.n[id].v++;
    if(from && from !== id){ const k = from + '>' + id; M.e[k] = (M.e[k]||0) + 1; } }
  if(bk.portOf && bk.portOf[id]) F(c).at = bk.portOf[id];
  let steps = clone(sec.s || []); markWait(steps);
  say(c, id === 'start' ? (bk.startLine || `You begin ${bk.title}.`) : `Turn to ${id}.`);
  c.g.q = steps; run(c);
}
function finish(c, kind, why){
  const bk = book(c); c.g.over = kind; c.g.q = []; c.g.fight = null;
  c.done = c.done || {}; c.done[c.g.book] = kind;
  const Lb = api.lib(), lid = bk.id; Lb[lid] = Lb[lid] || {}; Lb[lid].own = true; Lb[lid].st = kind === 'win' ? 'done' : 'dead';
  if(kind === 'dead'){ mark(c, 'died here'); markK(c, 'dead'); }
  say(c, why || (kind === 'dead' ? 'You are dead.' : 'Your adventure ends here.'));
}
/* death: the book's death section (680 in The War-Torn Kingdom) offers the resurrection deal */
function die(c, why){ const bk = book(c); if(why) say(c, why); markK(c, 'dead'); if(bk.death && bk.S[bk.death]){ c.g.q = []; return enter(c, bk.death); } finish(c, 'dead'); }
function hurt(c, n, why){ chgStam(c, -n, {why}); if(dead(c)){ die(c); return true; } return false; }
const WAITS = ['choose','roll','abil','fight','num','lose','pick','shop','harbor','house','bank','invest','away','rank','ship'];
function run(c){
  let guard = 0;
  while(c.g && !c.g.over && c.g.q.length && guard++ < 400){
    const st = c.g.q[0], bk = book(c);
    switch(st.t){
      case 'note': c.g.q.shift(); say(c, st.x); break;
      case 'goto': if(st.w && !st.go) return; c.g.q.shift(); return enter(c, String(st.to));
      case 'end': c.g.q.shift(); return finish(c, st.k || 'dead', st.x);
      case 'die': c.g.q.shift(); return die(c, st.x);
      case 'ep': c.g.q.shift(); if(st.n < 0){ if(hurt(c, -st.n, st.why)) return; } else if(st.full){ chgStam(c, 999, {why:st.why}); } else chgStam(c, st.n, {why:st.why}); break;
      case 'abilAdd': { c.g.q.shift(); const b = base(c, st.k); c.ab[st.k] = Math.max(1, Math.min(12, b + st.n)); say(c, `${ABN[st.k]} ${b} → ${c.ab[st.k]}${st.why ? ' · ' + st.why : ''}.`); break; }
      case 'gold': { c.g.q.shift(); const b = num(c.gold), v = st.all ? 0 : Math.max(0, b + st.n); c.gold = v; say(c, v >= b ? `+${v - b} Shards${st.why ? ' · ' + st.why : ''} (${v}).` : `You lose ${b - v} Shards${st.why ? ' · ' + st.why : ''} (${v} left).`); break; }
      case 'item': { c.g.q.shift(); const add = [].concat(st.n);
        for(const n of add){ if(inv(c).length >= 12){ c.g.q.unshift({t:'lose', n:1, full:n, q:`You can carry only 12 possessions. To take the ${iname(n)}, give up something, or leave it.`}); break; } inv(c).push(n); say(c, `You take: ${n}.`); mark(c, iname(n)); markK(c, 'find'); }
        if(c.g.q[0] && c.g.q[0].t === 'lose') return; break; }
      case 'drop': c.g.q.shift(); for(const n of [].concat(st.n)){ const i = inList(inv(c), n); if(i >= 0){ say(c, `${inv(c)[i]} is gone.`); inv(c).splice(i, 1); } } break;
      case 'cw': c.g.q.shift(); for(const w of [].concat(st.n)){ if(!hasCw(c, w)){ cws(c).push(w); say(c, `Codeword: ${w}.`); } } break;
      case 'uncw': c.g.q.shift(); for(const w of [].concat(st.n)){ if(hasCw(c, w)){ c.cw = cws(c).filter(x => nk(x) !== nk(w)); say(c, `You lose the codeword ${w}.`); } } break;
      case 'title': c.g.q.shift(); c.titles = c.titles || []; if(!c.titles.some(x => nk(x) === nk(st.n))){ c.titles.push(st.n); say(c, `Title: ${st.n}.`); mark(c, st.n); } break;
      case 'untitle': c.g.q.shift(); c.titles = (c.titles || []).filter(x => nk(x) !== nk(st.n)); break;
      case 'bless': c.g.q.shift(); c.bless = c.bless || []; if(!blessed(c, st.n)){ c.bless.push(st.n); say(c, `Blessing: ${st.n}.`); } else say(c, `You already have the ${st.n} blessing.`); break;
      case 'unbless': c.g.q.shift(); unbless(c, st.n); say(c, `Blessing used: ${st.n}.`); break;
      case 'god': c.g.q.shift(); c.god = st.n || ''; say(c, st.n ? `You are now an initiate of ${st.n}.` : 'You are no longer an initiate of any god.'); break;
      case 'res': c.g.q.shift(); c.res = st.sec ? {sec:String(st.sec), at:st.at, book:c.g.book} : null; say(c, st.sec ? `Resurrection arranged: ${st.at}.` : 'Your resurrection deal is cancelled.'); break;
      case 'ill': c.g.q.shift(); if((st.k || 'disease') !== 'curse' && blessed(c, 'Immunity to Disease and Poison')){ unbless(c, 'Immunity to Disease and Poison'); say(c, `Maka's blessing protects you from ${st.n}.`); break; } if(!ills(c).some(x => nk(x.n) === nk(st.n))){ ills(c).push({n:st.n, m:st.m || {}, k:st.k || 'disease'}); say(c, `${st.k === 'poison' ? 'Poison' : st.k === 'curse' ? 'Curse' : 'Disease'}: ${st.n}.`); } break;
      case 'cure': c.g.q.shift(); { const b = ills(c).length; c.ills = st.n ? ills(c).filter(x => nk(x.n) !== nk(st.n)) : ills(c).filter(x => (st.k ? !st.k.includes(x.k) : x.k === 'curse')); if(ills(c).length < b) say(c, 'You are cured.'); } break;
      case 'tick': c.g.q.shift(); { c.ticks = c.ticks || {}; const T = c.ticks[c.g.book] = c.ticks[c.g.book] || {}; const s = st.sec || c.g.sec; T[s] = num(T[s]) + 1; } break;
      case 'flag': c.g.q.shift(); F(c)[st.k] = st.v === undefined ? true : st.v; break;
      case 'unflag': c.g.q.shift(); delete F(c)[st.k]; break;
      case 'if': c.g.q.shift(); { const s = clone(test(c, st.c) ? st.y || [] : st.n || []); markWait(s); c.g.q.unshift(...s); } break;
      case 'fn': { c.g.q.shift(); const r = bk.fn[st.f](c, st, H); if(r === 'stop') return; if(Array.isArray(r)){ markWait(r); c.g.q.unshift(...r); } if(c.g.over) return; break; }
      case 'choose': { const ok = st.o.filter(o => !o[2] || test(c, o[2]));
        if(!ok.length){ c.g.q.shift(); if(st.none) c.g.q.unshift(...st.none); else say(c, 'None of these choices fits what you have.'); break; }
        if(st.auto && ok.length === 1){ c.g.q.shift(); c.g.q.unshift(...clone(ok[0][1])); break; }
        return; }
      case 'shop': if(!st.aug){ st.rows = st.rows.concat((bk.anySell || []).filter(r => !st.rows.some(x => nk(x[0]) === nk(r[0])))); st.aug = 1; } return;
      case 'lose': if(!loseOpts(c, st).length && !st.full){ c.g.q.shift(); break; } return;
      case 'fight': if(!c.g.fight) initFight(c, st); return;
      default: if(WAITS.includes(st.t)) return; c.g.q.shift();
    }
  }
}
const H = {say:(...a) => say(...a), test:(...a) => test(...a), chgStam:(...a) => chgStam(...a), hurt:(...a) => hurt(...a), has:(...a) => has(...a), F:(...a) => F(...a), finish:(...a) => finish(...a), rec, inv:(...a) => inv(...a), eff:(...a) => eff(...a), ships:(...a) => ships(...a), aboard:(...a) => aboard(...a), cws:(...a) => cws(...a), roll, sum, num};
function loseOpts(c, st){ let o = inv(c).slice(); if(st.only) o = o.filter(x => st.only.some(y => nk(iname(y)) === nk(iname(x)) || nk(y) === nk(x))); if(st.keep) o = o.filter(x => !st.keep.some(y => nk(y) === nk(x))); return [...new Set(o)]; }

/* ---------- ability rolls and dice ---------- */
const abilMods = (c, st) => { const P = []; const T = F(c).temp; if(T && T.k === st.a) P.push([T.why || 'a potion', T.n]); for(const [d, cond, why] of st.mods || []) if(test(c, cond)) P.push([why, d]); return P; };
function abilView(c, st){ const A = c.g.ab || {}, k = st.a, v = eff(c, k), P = abilMods(c, st), m = P.reduce((a, p) => a + p[1], 0);
  const head = L(`${esc(st.q || `Make a ${ABN[k]} roll`)}: Difficulty ${st.d}`, `Two dice + your ${ABN[k]} of ${v}${m ? ` ${sgn(m)} (${P.map(p => p[0]).join(', ')})` : ''}: more than ${st.d} succeeds.`);
  if(A.failed) return `${head}<p class="hint">You rolled ${A.tot}: a failure.</p><div class="gopts">${blessed(c, k) ? `<button data-a="fbless" data-v="${k}"><span>Use your ${ABN[k]} blessing to roll again</span></button>` : ''}${blessed(c, 'Luck') ? `<button data-a="fbless" data-v="Luck"><span>Use your Luck blessing to roll again</span></button>` : ''}<button data-a="faccept"><span>Accept the failure</span></button></div>`;
  return `${head}${diceBtn('fabil', `Roll for ${ABN[k]}`, 2, null, `Two dice ${sgn(v + m)}; more than ${st.d}`)}`; }
function abilRoll(c){ const st = c.g.q[0]; if(!st || st.t !== 'abil') return; const A = c.g.ab = c.g.ab || {}; if(A.failed) return;
  const k = st.a, v = eff(c, k), m = abilMods(c, st).reduce((a, p) => a + p[1], 0), d = roll(2), tot = sum(d) + v + m, ok = tot > num(st.d);
  rec(`${ABN[k]} roll`, d, 6, v + m, `more than ${st.d} succeeds`); say(c, `${ABN[k]} roll: ${d.join(' + ')} + ${v + m} = ${tot} against Difficulty ${st.d}: ${ok ? 'success' : 'failure'}.`);
  if(ok) return abilDone(c, true); A.tot = tot;
  if(blessed(c, k) || blessed(c, 'Luck')){ A.failed = true; return; } abilDone(c, false); }
function abilDone(c, ok){ const st = c.g.q[0]; c.g.ab = null; if(F(c).temp && F(c).temp.k === st.a) delete F(c).temp; c.g.q.shift(); const s = clone(ok ? st.y || [] : st.n || []); markWait(s); c.g.q.unshift(...s); run(c); }

/* plain dice: rows [lo, hi, steps]; mods [[d, cond, why]]; st.rank: compare with your Rank */
function rollMod(c, st){ let v = num(st.add), t = st.add ? (st.addWhy || '') : ''; for(const [d, cond, why] of st.mods || []) if(test(c, cond)){ v += d; t = t ? t + ', ' + why : why; }
  if(st.addRank){ v += num(c.rank); t = t ? t + ', your Rank' : 'your Rank'; } return {v, t}; }
function nDice(c, st){ return typeof st.n === 'function' ? st.n(c) : st.n === 'ship' ? ({Barque:1, Brigantine:2, Galleon:3}[(aboard(c) || {}).type] || 1) : st.n === 'warrior' ? (test(c, 'prof:Warrior') ? 3 : 2) : (st.n || 2); }
function rollView(c, st){ const m = rollMod(c, st), n = nDice(c, st), R = c.g.rr;
  if(R) return `${L(esc(st.q || 'Roll the dice'), `You rolled ${R.v}.`)}<div class="gopts"><button data-a="fbless" data-v="LuckRoll"><span>Use your Luck blessing to roll again</span></button><button data-a="frollok"><span>Keep this roll</span></button></div>`;
  return `${L(esc(st.q || 'Roll the dice'), st.hint ? esc(st.hint) : '')}${diceBtn('froll', st.btn || `Roll ${n} ${n === 1 ? 'die' : 'dice'}`, n, null, m.t ? `${m.t} ${sgn(m.v)}` : (st.cmp === 'rank' ? `Your Rank is ${num(c.rank)}` : ''))}`; }
function rollDo(c){ const st = c.g.q[0]; if(!st || st.t !== 'roll' || c.g.rr) return; const n = nDice(c, st), d = roll(n), m = rollMod(c, st), v = Math.max(st.floor0 ? 0 : -99, sum(d) + m.v);
  rec(st.q || 'Roll', d, 6, m.v, m.t); say(c, `You roll ${d.join(' + ')}${m.v ? ` ${sgn(m.v)}` : ''} = ${v}.`); if(st.k) F(c)[st.k] = v;
  if(blessed(c, 'Luck') && st.luck !== false){ c.g.rr = {v}; return; } rollApply(c, v); }
function rollApply(c, v){ const st = c.g.q[0]; c.g.rr = null; c.g.lastRoll = v; c.g.q.shift();
  if(st.cmp === 'rank'){ const s = clone(v <= num(c.rank) ? st.yes || [] : st.no || []); markWait(s); c.g.q.unshift(...s); return run(c); }
  if(st.hurt){ c.g.q.unshift({t:'ep', n:-v, why:st.why}); }
  if(st.gain){ c.g.q.unshift({t:'gold', n:v * num(st.gain), why:st.why}); }
  const row = (st.tbl || []).find(r => v >= r[0] && v <= r[1]); if(row){ const s = clone(row[2]); markWait(s); c.g.q.unshift(...s); } run(c); }

/* ---------- combat: COMBAT rolls against Defense; the margin is the Stamina lost ---------- */
function initFight(c, st){ const list = st.foes.map((x, i) => ({n:x[0], com:x[1], def:x[2], sta:x[3], sta0:x[3], i}));
  c.g.fight = {list, cur:0, ph:st.first === 'foe' ? 'foe' : 'you', rnd:0, last:null}; }
const curFoe = f => f.list.find(x => x.sta > 0 && (f.together || true));
function fightView(c, st){ const f = c.g.fight, x = f.list.find(y => y.sta > 0); if(!x) return '';
  const add = num(st.add) + (st.addIf && test(c, st.addIf[1]) ? st.addIf[0] : 0) + (F(c).temp && F(c).temp.k === 'COMBAT' ? F(c).temp.n : 0), myAtk = eff(c, 'COMBAT') + add, myDef = defense(c) + num(st.defAdd);
  const barH = (v, mx, cls) => { const p = mx > 0 ? Math.max(0, Math.min(100, Math.round(100 * v / mx))) : 0; return `<span class="bbar ${cls||''}${p<=25?' low':''}"><i style="width:${p}%"></i></span>`; };
  const rows = f.list.map(y => `<div class="bfoe${y.sta <= 0 ? ' out' : ''}"><span class="bn">${esc(y.n)} <small>Combat ${y.com}, Defense ${y.def}</small></span>${barH(Math.max(0, y.sta), y.sta0)}<span class="bv">${Math.max(0, y.sta)}<small>/${y.sta0}</small></span></div>`).join('');
  const card = `<div class="bcard"><div class="bside"><div class="bhead">${f.list.length > 1 ? (st.seq ? 'One at a time' : 'Your foes') : esc(x.n)}</div>${rows}</div><div class="bvs">vs</div><div class="bside"><div class="bhead">${esc(c.name || 'You')}</div><div class="bfoe"><span class="bn">Stamina <small>Combat ${myAtk}, Defense ${myDef}</small></span>${barH(num(c.end), num(c.endI) || 9, 'you')}<span class="bv">${num(c.end)}<small>/${num(c.endI)}</small></span></div></div></div>`;
  const last = f.last ? `<p class="hint">${esc(f.last)}</p>` : '';
  const flee = st.flee && f.rnd >= num(st.flee.after) && f.ph === 'you' ? `<div class="gopts"><button data-a="fflee"><span>${esc(st.flee.label || 'Flee')}</span></button></div>` : '';
  const stop = st.stop && f.ph === 'you' && f.rnd > 0 ? `<div class="gopts"><button data-a="fstop"><span>${esc(st.stop[0])}</span></button></div>` : '';
  if(f.fhit) return `<div class="gfight"><p class="gfoe"><b>Combat</b> · round ${f.rnd}</p>${card}${last}<div class="gopts"><button data-a="ffoeluck"><span>Use your Luck blessing: ${esc(x.n)} rolls again</span></button><button data-a="ffoeok"><span>Take the blow</span></button></div></div>`;
  if(f.miss) return `<div class="gfight"><p class="gfoe"><b>Combat</b> · round ${f.rnd}</p>${card}${last}<div class="gopts">${blessed(c, 'COMBAT') && rul(c, 'rBless') === 'b' ? `<button data-a="fbless" data-v="COMBATfight"><span>Use your Combat blessing to roll again</span></button>` : ''}${blessed(c, 'Luck') ? `<button data-a="fbless" data-v="Luckfight"><span>Use your Luck blessing to roll again</span></button>` : ''}<button data-a="fmissok"><span>Accept the miss</span></button></div></div>`;
  const btn = f.ph === 'you' ? diceBtn('fatk', f.rnd ? 'Your next attack' : 'Your first attack', 2, null, `Two dice + Combat ${myAtk}; more than ${x.def} hits ${esc(x.n)}`) : diceBtn('fdef', `${x.n} strikes at you`, 2, null, `Two dice + ${x.com}; more than your Defense of ${myDef} hurts you`);
  return `<div class="gfight"><p class="gfoe"><b>Combat</b>${f.rnd ? ` · round ${f.rnd}` : ''}</p>${card}${st.note ? `<p class="hint">${esc(st.note)}</p>` : ''}${last}${btn}${flee}${stop}</div>`; }
function fightAtk(c, again){ const st = c.g.q[0], f = c.g.fight; if(!st || st.t !== 'fight' || !f || (f.ph !== 'you' && !again)) return; const x = f.list.find(y => y.sta > 0);
  const add = num(st.add) + (st.addIf && test(c, st.addIf[1]) ? st.addIf[0] : 0) + (F(c).temp && F(c).temp.k === 'COMBAT' ? F(c).temp.n : 0), m = eff(c, 'COMBAT') + add, d = roll(2), tot = sum(d) + m, dm = tot - x.def;
  if(!again) f.rnd++; f.miss = false; rec('Your attack', d, 6, m, `more than ${x.def} hits`);
  if(dm > 0){ x.sta = Math.max(0, x.sta - dm); f.last = `You roll ${tot} against Defense ${x.def}: ${x.n} loses ${dm} Stamina${x.sta <= 0 ? ' and is beaten' : ''}.`; say(c, f.last); }
  else { f.last = `You roll ${tot} against Defense ${x.def}: a miss.`; say(c, f.last); if(blessed(c, 'Luck') || (blessed(c, 'COMBAT') && rul(c, 'rBless') === 'b')){ f.miss = true; return; } }
  afterAtk(c); }
function afterAtk(c){ const st = c.g.q[0], f = c.g.fight; if(!f.list.some(y => y.sta > 0)) return fightEnd(c, true);
  if(st.winAt && f.list.every(y => y.sta <= num(st.winAt))) return fightEnd(c, true);
  if(st.rounds && f.rnd >= st.rounds){ return fightEnd(c, 'rounds'); }
  f.ph = 'foe'; }
function fightDef(c){ const st = c.g.q[0], f = c.g.fight; if(!st || st.t !== 'fight' || !f || f.ph !== 'foe' || (f.fhit && f.fhit !== 'used')) return; const x = f.list.find(y => y.sta > 0), myDef = defense(c) + num(st.defAdd);
  const d = roll(2), tot = sum(d) + x.com, dm = tot - myDef; rec(`${x.n} attacks`, d, 6, x.com, `more than ${myDef} hurts you`);
  if(dm > 0 && blessed(c, 'Luck') && !f.fhit){ f.fhit = {dm, tot, n:x.n}; f.last = `${x.n} rolls ${tot} against your Defense ${myDef}: that would cost you ${dm} Stamina.`; say(c, f.last); return; }
  f.fhit = null; foeHit(c, st, f, x, dm, tot, myDef); }
function foeHit(c, st, f, x, dm, tot, myDef){
  if(dm > 0){ if(st.hurtFlag) F(c)[st.hurtFlag] = 1; c.end = Math.max(0, num(c.end) - dm); f.last = `${x.n} rolls ${tot} against your Defense ${myDef}: you lose ${dm} Stamina (${c.end}).`; } else f.last = `${x.n} rolls ${tot} against your Defense ${myDef}: a miss.`;
  say(c, f.last);
  if(num(c.end) <= (st.loseAt != null ? num(st.loseAt) : 0)) return fightEnd(c, false);
  if(f.rnd === 0) f.rnd = 1;
  f.ph = 'you'; }
function fightEnd(c, won){ const st = c.g.q[0]; c.g.fight = null; if(F(c).temp && F(c).temp.k === 'COMBAT') delete F(c).temp; c.g.q.shift();
  if(won === 'rounds'){ const s = clone(st.after || []); markWait(s); c.g.q.unshift(...s); return run(c); }
  if(won){ markK(c, 'fight'); const s = clone(st.win || []); markWait(s); c.g.q.unshift(...s); return run(c); }
  if(st.lose){ if(num(c.end) <= 0 && !st.ko) { } const s = clone(st.lose); markWait(s); c.g.q.unshift(...s); return run(c); }
  die(c, 'You are beaten.'); }

/* ---------- markets, the harbormaster, houses, the bank ---------- */
const KIND_ARM = /^(armor|armor)$/;
function sellMatch(c, row){ const [n, , , k] = row; const I = inv(c);
  if(k === 'weapon'){ const b = num(row[4]); return I.findIndex(x => isWeapon(x) && num(bonusOf(x).COMBAT) === b); }
  if(k === 'armor'){ const b = num(bonusOf(n).DEF); return I.findIndex(x => num(bonusOf(x).DEF) === b && b > 0); }
  return inList(I, n); }
const WEAPONS = /\b(sword|axe|battle-axe|spear|staff|mace|dagger|trident|knife|hammer|club|bow|crossbow|scimitar|cutlass|flail|halberd|lance|pike|sabre|rapier|maul|morning star|weapon|blade|glaive|falchion)\b/i;
const isWeapon = s => WEAPONS.test(iname(s)) || (bonusOf(s).COMBAT && !/wand|ring|amulet|gauntlet/i.test(s));
function shopView(c, st){ const rows = st.rows, I = inv(c);
  const line = (r, i) => { const [n, buy, sell, k] = r, si = sellMatch(c, r);
    const canBuy = buy != null && num(c.gold) >= buy && (k === 'cargo' || I.length < 12);
    return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:3px 0;border-bottom:1px solid rgba(0,0,0,.08)"><span>${esc(n)}</span><span style="display:flex;gap:6px;flex:none;align-items:center">${buy != null ? `<button data-a="fbuy" data-v="${i}"${canBuy ? '' : ' disabled'}>Buy ${buy}</button>` : '<small class="hint">not sold here</small>'}${sell != null ? `<button data-a="fsell" data-v="${i}"${si >= 0 ? '' : ' disabled'}>Sell ${sell}</button>` : ''}</span></div>`; };
  const grp = []; let last = null; rows.forEach((r, i) => { if(r[5] && r[5] !== last){ grp.push(`<h4 style="margin:10px 0 4px">${esc(r[5])}</h4>`); last = r[5]; } grp.push(line(r, i)); });
  return `${L(esc(st.q || 'The market'), `You have ${num(c.gold)} Shards and ${I.length} of 12 possessions. Buy or sell what you like, then go on.`)}<div class="gsum">${grp.join('')}</div>${st.weapon ? `<p class="hint">A weapon you buy here can be of any type: name it below before you buy.</p><div class="acts"><input id="fwname" value="${esc(F(c).wname || 'sword')}" style="max-width:12em" aria-label="Weapon type"></div>` : ''}<div class="gopts"><button data-a="fdone"><span>${esc(st.done || 'Done')}</span></button></div>`; }
function wname(c){ const el = typeof document !== 'undefined' && document.getElementById('fwname'); const v = (el && el.value.trim()) || F(c).wname || 'sword'; F(c).wname = v.slice(0, 24); return F(c).wname; }
function itemFor(c, r){ const [n, , , k] = r; if(k === 'weapon'){ const b = num(r[4]); return b ? `${wname(c)} (COMBAT +${b})` : wname(c); } return n.replace(/\s+\)/, ')'); }

function harborView(c, st){ const port = st.port, here = shipsAt(c, port), g = num(c.gold);
  const P = (st.pass || []).map((p, i) => `<button data-a="fpass" data-v="${i}"${g >= p[1] ? '' : ' disabled'}><span>${esc(p[0])}: ${p[1]} Shards</span></button>`).join('');
  const ship = s => { const cap = SHIPS[s.type], ci = CREW.indexOf(s.crew), up = (st.crewUp || [])[ci];
    return `<div class="crow"><span class="ck" style="font-style:normal">${esc(s.name)}</span><span class="cv">${s.type}, ${s.crew} crew, cargo ${cargoN(s)} of ${cap}${(s.cargo || []).length ? ': ' + s.cargo.map(esc).join(', ') : ''}<br>
      ${up != null ? `<button data-a="fcrew" data-v="${s.id}"${g >= up ? '' : ' disabled'}>Make the crew ${CREW[ci + 1]}: ${up} Shards</button>` : ''} <button data-a="fsellship" data-v="${s.id}">Sell the ship: ${Math.floor((st.ships || {})[s.type] / 2) || 0} Shards</button></span></div>`
      + (st.cargo ? `<div class="crow"><span class="ck">Cargo</span><span class="cv">${Object.entries(st.cargo).map(([k, [b, sl]]) => `${esc(k)} <button data-a="fcargo" data-v="${s.id}|b|${k}"${b != null && g >= b && cargoN(s) < cap ? '' : ' disabled'}>buy ${b ?? '–'}</button><button data-a="fcargo" data-v="${s.id}|s|${k}"${sl != null && (s.cargo || []).includes(k) ? '' : ' disabled'}>sell ${sl ?? '–'}</button>`).join('<br>')}</span></div>` : ''); };
  const buy = st.ships ? Object.entries(st.ships).map(([t, cost]) => `<button data-a="fbuyship" data-v="${t}"${g >= cost ? '' : ' disabled'}><span>Buy a ${t.toLowerCase()} (${SHIPS[t]} Cargo Unit${SHIPS[t] > 1 ? 's' : ''}): ${cost} Shards</span></button>`).join('') : '';
  return `${L(esc(st.q || 'The harbormaster'), `You have ${num(c.gold)} Shards.${here.length ? '' : ' None of your ships is in this harbor.'}`)}${P ? `<h4>Passage</h4><div class="gopts">${P}</div>` : ''}${buy ? `<h4>Ships for sale</h4><div class="acts"><input id="fsname" placeholder="Name your ship" style="max-width:14em" aria-label="Ship name"></div><div class="gopts">${buy}</div>` : ''}${here.length ? `<h4>Your ships here</h4><div class="gsum">${here.map(ship).join('')}</div>` : ''}
    <div class="gopts">${st.sail != null && here.length ? here.map(s => `<button data-a="fsail" data-v="${s.id}"><span>Set sail in ${esc(s.name)}</span></button>`).join('') : ''}<button data-a="fdone"><span>${esc(st.done || 'Leave the harbor')}</span></button></div>`; }
function houseView(c, st){ const h = (c.houses || {})[st.city]; if(!h) return `${L('Your town house')}<p class="hint">You do not own a house here.</p><div class="gopts"><button data-a="fdone"><span>Go on</span></button></div>`;
  return `${L(`Your town house in ${esc(st.city)}`, 'Leave possessions and money here, or take them back. You can rest here and recover all your Stamina.')}<div class="gsum"><div class="crow"><span class="ck">Stored</span><span class="cv">${h.items.length ? h.items.map((x, i) => `${esc(x)} <button data-a="fhtake" data-v="${i}"${inv(c).length < 12 ? '' : ' disabled'}>take</button>`).join('<br>') : 'nothing'}</span></div><div class="crow"><span class="ck">Money</span><span class="cv">${num(h.gold)} Shards</span></div><div class="crow"><span class="ck">Carrying</span><span class="cv">${inv(c).map((x, i) => `${esc(x)} <button data-a="fhleave" data-v="${i}">leave</button>`).join('<br>') || 'nothing'}</span></div></div>
    <div class="acts"><input type="number" id="fhamt" min="0" style="max-width:8em" aria-label="Shards"><button data-a="fhgold" data-v="in">Leave Shards</button><button data-a="fhgold" data-v="out">Take Shards</button>${num(c.end) < num(c.endI) ? '<button data-a="fhrest">Rest (recover all Stamina)</button>' : ''}</div><div class="gopts"><button data-a="fdone"><span>${esc(st.done || 'Go on')}</span></button></div>`; }
function bankView(c, st){ const b = num(c.bank);
  return `${L('The merchants\u2019 guild: your bank account', `Money banked: ${b} Shards. The guild takes 10% of every withdrawal (fractions in its favor). You carry ${num(c.gold)} Shards.`)}<div class="acts"><input type="number" id="fbamt" min="0" style="max-width:8em" aria-label="Shards"><button data-a="fbank" data-v="in">Deposit</button><button data-a="fbank" data-v="out">Withdraw</button></div><div class="gopts"><button data-a="fdone"><span>${esc(st.done || 'Go on')}</span></button></div>`; }
function investView(c, st){ const v = num((c.invest || {})[st.guild]);
  return `${L(`The merchants\u2019 guild of ${esc(st.guild)}: investments`, `Money invested here: ${v} Shards. Invest in multiples of 100, or withdraw what is invested.`)}<div class="acts"><input type="number" id="fiamt" min="0" step="100" style="max-width:8em" aria-label="Shards"><button data-a="finv" data-v="in">Invest</button><button data-a="finv" data-v="out">Withdraw all (${v})</button></div><div class="gopts"><button data-a="fdone"><span>${esc(st.done || 'Go on')}</span></button></div>`; }
const amt = id => { const el = typeof document !== 'undefined' && document.getElementById(id); return Math.max(0, Math.floor(num(el ? el.value : 0))); };

/* ---------- views ---------- */
function seenNote(c, steps){ const to = (steps || []).find(x => x && x.t === 'goto'); if(!to) return ''; const M = ((c.maps || {})[c.g.book] || {n:{}}).n[String(to.to)]; return M ? `<small class="gknow">You have been here before</small>` : ''; }
function stepView(c){
  const g = c.g, st = g.q[0];
  if(g.over){ return `<p class="gover ${g.over === 'win' ? 'won' : ''}">${esc(g.log[0] || '')}</p>${g.over !== 'win' ? recap(c) : ''}<div class="acts">${g.over !== 'win' ? '<button class="go big" data-a="fagain">Start again</button>' : ''}<button data-a="fquit">Leave the guide</button></div>`; }
  if(!st) return '<p class="hint">Nothing to do here.</p>';
  switch(st.t){
    case 'choose': { const ok = st.o.map((o, i) => [o, i]).filter(([o]) => !o[2] || test(c, o[2]));
      return `${L(esc(st.q || 'What do you do?'), st.sub ? esc(st.sub) : '')}<div class="gopts">${ok.map(([o, i]) => `<button data-a="fchoose" data-v="${i}"><span>${esc(o[0])}${seenNote(c, o[1])}</span>${o[3] ? `<b>${esc(o[3])}</b>` : ''}</button>`).join('')}</div>`; }
    case 'goto': return `<div class="gopts"><button data-a="fgoto"><span>Turn to ${esc(String(st.to))}</span></button></div>`;
    case 'abil': return abilView(c, st);
    case 'roll': return rollView(c, st);
    case 'fight': return c.g.fight ? fightView(c, st) : '';
    case 'shop': return shopView(c, st);
    case 'harbor': return harborView(c, st);
    case 'house': return houseView(c, st);
    case 'bank': return bankView(c, st);
    case 'invest': return investView(c, st);
    case 'rank': return `${L('You go up one Rank', `Rank ${num(c.rank)} → ${num(c.rank) + 1}. Roll one die: the score is the Stamina you gain permanently. Your Defense rises by 1 with your Rank.`)}${diceBtn('frank', 'Roll for Stamina', 1)}`;
    case 'away': return `${L(`This leads into ${esc(st.book)}, section ${esc(String(st.sec))}`, 'That book is not guided in this app yet. As the rules say, if you do not have the next book, just turn back. Your hero, codewords and possessions are kept.')}<div class="gopts">${st.back ? `<button data-a="faway"><span>Turn back to ${esc(String(st.back))}</span></button>` : `<button data-a="faway"><span>Turn back to ${esc(String(c.g.prev || ''))}</span></button>`}</div>`;
    case 'num': return `${L(esc(st.q), st.hint ? esc(st.hint) : '')}<div class="acts"><input type="number" inputmode="numeric" id="fnum" min="${st.min||0}" max="${st.max||999}" style="max-width:9em"><button class="go big" data-a="fnum">${esc(st.btn || 'OK')}</button></div>`;
    case 'lose': { const o = loseOpts(c, st), left = num(st.n || 1) - num(st.done);
      return `${L(esc(st.q || 'Choose what you lose'), st.full ? '' : `${left} more.`)}<div class="gopts">${o.map(x => `<button data-a="flose" data-v="${esc(x)}"><span>${st.full ? 'Give up the ' : ''}${esc(x)}</span></button>`).join('')}${st.full ? `<button data-a="floseskip"><span>Leave the ${esc(iname(st.full))}</span></button>` : ''}</div>`; }
    case 'pick': { const o = st.o === 'abilities' ? AB : st.o; return `${L(esc(st.q || 'Choose'), st.sub ? esc(st.sub) : '')}<div class="gopts">${o.map((x, i) => `<button data-a="fpick" data-v="${i}"${st.max && (st.done || []).length >= st.max ? ' disabled' : ''}${(st.done || []).includes(i) ? ' disabled' : ''}><span>${esc(st.o === 'abilities' ? ABN[x] : Array.isArray(x) ? x[0] : x)}</span></button>`).join('')}${st.max ? `<button data-a="fpickdone"><span>Done</span></button>` : ''}</div>`; }
  }
  return '';
}
/* the last few sections you arrived at, kept so that after a death you can go back and try again */
const SNAPS = 6;
function snapTake(c, id){ const g = c.g; if(!g) return; const Ls = g.snaps || [];
  if(Ls.length && Ls[Ls.length-1].sec === String(id) && Ls[Ls.length-1].n === (c.path||[]).length) return;
  const d = JSON.stringify(c, (k, v) => (k === 'maps' || k === 'snaps') ? undefined : v);
  Ls.push({sec:String(id), n:(c.path||[]).length, d}); g.snaps = Ls.slice(-SNAPS); }
function snapBack(c, i){ const g = c.g, Ls = (g && g.snaps) || [], x = Ls[num(i)]; if(!x) return false; const keep = Ls.slice(0, num(i)), maps = c.maps, d = JSON.parse(x.d);
  for(const k of Object.keys(c)) if(k !== 'maps') delete c[k]; Object.assign(c, d); c.maps = maps; c.g.snaps = keep; say(c, `You go back to section ${x.sec} and try again.`); enter(c, x.sec); return true; }
function recap(c){ const g = c.g, Ls = (g.snaps || []).map((x, i) => Object.assign({i}, x)).reverse(), ev = g.log.slice(0, 10).reverse();
  return `<div class="grecap"><h4>How it happened</h4><ol class="glast">${ev.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
  ${Ls.length ? `<h4>Go back and try again</h4><p class="hint">Back to where you stood as you arrived; the dice fall afresh.</p><div class="gopts">${Ls.map((x, j) => `<button data-a="frewind" data-v="${x.i}"><span>${j === 0 ? 'Try section ' + esc(x.sec) + ' again' : 'Back to section ' + esc(x.sec)}</span></button>`).join('')}</div>` : ''}</div>`; }
function rulingsPanel(c){ const R = (book(c) || {}).rulings || []; if(!R.length) return ''; const cur = (F(c).rul || {});
  return `<details class="grules"><summary>Rulings (${R.length}): where the book can be read two ways</summary>${R.map(r => { const v = cur[r.k] || 'a'; return `<div class="grule"><p class="gq" style="font-size:16px">${esc(r.q)}</p>${r.why ? `<p class="hint">${esc(r.why)}</p>` : ''}<div class="chips">${['a','b'].map(o => `<button class="chip${v === o ? ' on' : ''}" data-a="frule" data-v="${r.k}:${o}" aria-pressed="${v === o}">${esc(r[o])}</button>`).join('')}</div></div>`; }).join('')}</details>`; }
const useOf = (c, it) => { const U = (book(c) || {}).use || {}; for(const k in U) if(nk(k) === nk(iname(it))) return U[k]; return null; };
function sheet(c){ const busy = !c.g || c.g.over || (c.g.q[0] && WAITS.includes(c.g.q[0].t) && !['choose','shop','house'].includes(c.g.q[0].t)) || c.g.fight;
  const ab = AB.map(k => { const b = base(c, k), e = eff(c, k); return `${ABN[k]} ${e}${e !== b ? ` <small>(${b})</small>` : ''}`; }).join(', ');
  const rows = [['Rank', `${num(c.rank)} (${TITLE[Math.min(9, num(c.rank) - 1)] || ''})`], ['Profession', esc(c.prof || '')], ['Stamina', `${num(c.end)} of ${num(c.endI)}`], ['Defense', defense(c)], ['Abilities', ab], ['Shards', num(c.gold)],
    ['Possessions', `${inv(c).map(esc).join(', ') || 'nothing'} <small>(${inv(c).length} of 12)</small>`], ['Codewords', cws(c).map(esc).join(', ') || 'none'], ['God', esc(c.god || 'none')], ['Blessings', (c.bless || []).map(esc).join(', ') || 'none'],
    ['Titles', (c.titles || []).map(esc).join(', ') || 'none'], ['Resurrection', c.res ? esc(c.res.at || ('section ' + c.res.sec)) : 'none'], ['Afflictions', ills(c).map(x => esc(x.n)).join(', ') || 'none']];
  if(ships(c).length) rows.push(['Ships', ships(c).map(s => `${esc(s.name)}: ${s.type}, ${s.crew} crew, cargo ${(s.cargo || []).map(esc).join(', ') || 'none'}${s.id === F(c).aboard ? ' (aboard)' : s.port ? ` (at ${esc(s.port)})` : ''}`).join('<br>')]);
  if(num(c.bank)) rows.push(['Bank', `${num(c.bank)} Shards`]);
  if(c.invest && Object.values(c.invest).some(v => num(v))) rows.push(['Invested', Object.entries(c.invest).filter(([, v]) => num(v)).map(([k, v]) => `${esc(k)}: ${num(v)}`).join(', ')]);
  if(c.houses && Object.keys(c.houses).length) rows.push(['Town houses', Object.keys(c.houses).map(esc).join(', ')]);
  const use = inv(c).map((x, i) => [x, i, useOf(c, x)]).filter(([x, i, u]) => u && (!busy || u.any) && (!u.if || test(c, u.if)) && (u.fight || !c.g.fight));
  const fuse = c.g && c.g.fight ? inv(c).map((x, i) => [x, i, useOf(c, x)]).filter(([x, i, u]) => u && u.fight && !u.any) : [];
  return `<details class="gstat"${c.g && c.g.sec === 'start' ? ' open' : ''}><summary>Your Adventure Sheet</summary><div class="gsum">${rows.map(([k, v]) => `<div class="crow"><span class="ck">${esc(k)}</span><span class="cv">${v}</span></div>`).join('')}</div>${use.concat(fuse).length ? `<div class="acts">${use.concat(fuse).map(([x, i, u]) => `<button data-a="fuse" data-v="${i}">${esc(u.label || 'Use the ' + x)}</button>`).join('')}</div>` : ''}</details>`; }

/* ---------- setting out ---------- */
function newHero(c, prof, pre){ const a = PROF[prof]; c.prof = prof; c.ab = {}; AB.forEach((k, i) => c.ab[k] = pre ? pre.ab[i] : a[i]);
  c.rank = 1; c.endI = c.end = 9; c.gold = 16; c.inv = pre ? pre.inv.slice() : ['sword', 'leather jerkin (Defense +1)', 'map'];
  c.cw = []; c.titles = []; c.bless = []; c.god = ''; c.res = null; c.ills = []; c.ships = []; c.houses = {}; c.bank = 0; c.invest = {}; c.ticks = {}; c.sf = {}; c.done = {}; c.maps = c.maps || {};
  if(pre) c.name = pre.n; c.flReady = true; c.flFor = keyFor(c); }
function setupView(c, key){ const bk = B()[key]; if(!bk) return '';
  const pre = bk.pregens || [];
  if(!c.flReady || c.flFor !== key) return `${L('Choose your adventurer', 'Take one of the book\u2019s ready-made heroes, or make your own: your profession sets your six abilities. Everyone begins at 1st Rank with 9 Stamina, 16 Shards and three possessions.')}
    <h3>The book\u2019s heroes</h3><div class="gopts">${pre.map((p, i) => `<button data-a="fpre" data-v="${i}"><span>${esc(p.n)}<small class="gknow">${esc(p.prof)}: ${AB.map((k, j) => ABN[k] + ' ' + p.ab[j]).join(', ')}. ${esc(p.inv.join(', '))}</small></span></button>`).join('')}</div>
    <h3>Your own</h3><div class="gopts">${Object.entries(PROF).map(([p, a]) => `<button data-a="fprof" data-v="${p}"><span>${p}<small class="gknow">${AB.map((k, j) => ABN[k] + ' ' + a[j]).join(', ')}</small></span></button>`).join('')}</div>`;
  return `<div class="acts"><label for="flname" style="align-self:center">Name</label><input id="flname" value="${esc(c.name || '')}" style="max-width:16em" aria-label="Your adventurer's name"><button data-a="frandname">Random name</button></div><div class="gsum">${[ ['Profession', esc(c.prof)], ['Abilities', AB.map(k => `${ABN[k]} ${base(c, k)}`).join(', ')], ['Stamina', num(c.endI)], ['Defense', defense(c)], ['Shards', num(c.gold)], ['Possessions', inv(c).map(esc).join(', ')]].map(([k, v]) => `<div class="crow"><span class="ck">${k}</span><span class="cv">${v}</span></div>`).join('')}</div>
    <div class="acts"><button class="go big" data-a="fstart">Begin at section 1</button><button data-a="fagain">Choose again</button></div>`; }
function card(c){
  const key = c.g ? c.g.book : keyFor(c), bk = B()[key]; if(!bk) return '';
  const map = api.mapView ? api.mapView(c, key) : '';
  if(!c.g) return `<section class="pn guide"><h2>Guided play</h2>${api.cover ? api.cover(key) : ''}${setupView(c, key)}${map}</section>`;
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
const Acts = {
  fpre(c, i){ const key = keyFor(c), bk = B()[key]; const p = bk && (bk.pregens || [])[num(i)]; if(!p || c.g) return; newHero(c, p.prof, p); },
  fprof(c, v){ const key = keyFor(c); if(!B()[key] || c.g || !PROF[v]) return; newHero(c, v); if(!c.name || c.name === 'New hero') c.name = 'Adventurer'; },
  frandname(c){ if(c.g || !c.flReady) return; const L = NAMES.filter(n => n !== c.name); c.name = L[rnd(L.length) - 1]; },
  fstart(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g || !c.flReady) return; const el = typeof document !== 'undefined' && document.getElementById('flname'); if(el && el.value.trim()) c.name = el.value.trim().slice(0, 40); start(c, key); },
  fchoose(c, i){ const st = cur(c); if(!st || st.t !== 'choose') return; const o = st.o[num(i)]; if(!o || (o[2] && !test(c, o[2]))) return; nxt(c, o[1]); },
  fgoto(c){ const st = cur(c); if(!st || st.t !== 'goto') return; st.go = 1; run(c); },
  fabil(c){ abilRoll(c); },
  faccept(c){ const st = cur(c); if(!st || st.t !== 'abil' || !c.g.ab || !c.g.ab.failed) return; abilDone(c, false); },
  fbless(c, v){ const st = cur(c); if(!st) return;
    if(st.t === 'abil' && c.g.ab && c.g.ab.failed && (v === st.a || v === 'Luck') && blessed(c, v)){ unbless(c, v); say(c, `You use your ${v === 'Luck' ? 'Luck' : ABN[v]} blessing.`); c.g.ab = null; abilRoll(c); return; }
    if(st.t === 'roll' && v === 'LuckRoll' && c.g.rr && blessed(c, 'Luck')){ unbless(c, 'Luck'); say(c, 'You use your Luck blessing.'); c.g.rr = null; rollDo(c); return; }
    if(st.t === 'fight' && c.g.fight && c.g.fight.miss){ const k = v === 'COMBATfight' ? 'COMBAT' : 'Luck'; if(!blessed(c, k)) return; unbless(c, k); say(c, `You use your ${k === 'COMBAT' ? 'Combat' : 'Luck'} blessing.`); fightAtk(c, true); } },
  froll(c){ rollDo(c); }, frollok(c){ if(c.g && c.g.rr) rollApply(c, c.g.rr.v); },
  ffoeluck(c){ const f = c.g && c.g.fight, st = cur(c); if(!f || !f.fhit || !blessed(c, 'Luck')) return; unbless(c, 'Luck'); say(c, 'You use your Luck blessing.'); f.fhit = 'used'; fightDef(c); if(f.fhit === 'used') f.fhit = null; },
  ffoeok(c){ const f = c.g && c.g.fight, st = cur(c); if(!f || !f.fhit || f.fhit === 'used') return; const h = f.fhit, x = f.list.find(y => y.sta > 0); f.fhit = null; foeHit(c, st, f, x, h.dm, h.tot, defense(c) + num(st.defAdd)); },
  fatk(c){ fightAtk(c); }, fdef(c){ fightDef(c); }, fmissok(c){ const f = c.g && c.g.fight; if(!f || !f.miss) return; f.miss = false; afterAtk(c); },
  fflee(c){ const st = cur(c); if(!st || st.t !== 'fight' || !st.flee) return; c.g.fight = null; nxt(c, st.flee.to); },
  fstop(c){ const st = cur(c); if(!st || st.t !== 'fight' || !st.stop) return; c.g.fight = null; nxt(c, st.stop[1]); },
  frank(c){ const st = cur(c); if(!st || st.t !== 'rank') return; const d = roll(1); rec('Stamina for your new Rank', d, 6, 0); c.rank = num(c.rank) + 1; c.endI = num(c.endI) + d[0]; c.end = num(c.end) + d[0]; say(c, `You go up to Rank ${c.rank}: +${d[0]} Stamina (${c.end} of ${c.endI}).`); mark(c, 'Rank ' + c.rank); nxt(c, []); },
  faway(c){ const st = cur(c); if(!st || st.t !== 'away') return; const b = String(st.back || c.g.prev || ''); c.g.q = []; if(b && book(c).S[b]) enter(c, b); },
  fnum(c){ const st = cur(c); if(!st || st.t !== 'num') return; const el = typeof document !== 'undefined' && document.getElementById('fnum'); const raw = el ? el.value : c._num, v = num(raw); if(raw === '' || raw == null || v < num(st.min) || (st.max && v > st.max)) return; F(c)[st.k] = v; nxt(c, []); },
  flose(c, v){ const st = cur(c); if(!st || st.t !== 'lose') return; const i = inList(inv(c), v); if(i < 0) return; say(c, `${inv(c)[i]} is gone.`); inv(c).splice(i, 1); st.done = num(st.done) + 1;
    if(st.full){ c.g.q.shift(); inv(c).push(st.full); say(c, `You take: ${st.full}.`); run(c); return; } if(st.done >= num(st.n || 1) || !loseOpts(c, st).length) c.g.q.shift(); run(c); },
  floseskip(c){ const st = cur(c); if(!st || st.t !== 'lose' || !st.full) return; say(c, `You leave the ${iname(st.full)}.`); nxt(c, []); },
  fpick(c, i){ const st = cur(c); if(!st || st.t !== 'pick') return; const o = st.o === 'abilities' ? AB : st.o, x = o[num(i)]; if(x == null) return;
    if(st.max){ st.done = st.done || []; if(st.done.includes(num(i)) || st.done.length >= st.max) return; st.done.push(num(i)); c.g.q.splice(1, 0, ...clone((x[1] || []))); markWait(c.g.q); if(st.done.length >= st.max){ c.g.q.shift(); run(c); } return; }
    if(st.o === 'abilities'){ c.g.q.shift(); c.g.q.unshift({t:'abilAdd', k:x, n:st.n || 1, why:st.why}); run(c); return; }
    nxt(c, Array.isArray(x) ? x[1] : (st.then || {})[x] || []); },
  fpickdone(c){ const st = cur(c); if(!st || st.t !== 'pick' || !st.max) return; nxt(c, []); },
  fdone(c){ const st = cur(c); if(!st || !['shop','harbor','house','bank','invest'].includes(st.t)) return; nxt(c, st.then || []); },
  fbuy(c, i){ const st = cur(c); if(!st || st.t !== 'shop') return; const r = st.rows[num(i)]; if(!r || r[1] == null || num(c.gold) < r[1] || inv(c).length >= 12) return; c.gold = num(c.gold) - r[1]; const it = itemFor(c, r); inv(c).push(it); say(c, `You buy ${it} for ${r[1]} Shards (${c.gold} left).`); },
  fsell(c, i){ const st = cur(c); if(!st || st.t !== 'shop') return; const r = st.rows[num(i)]; if(!r || r[2] == null) return; const si = sellMatch(c, r); if(si < 0) return; const it = inv(c)[si]; inv(c).splice(si, 1); c.gold = num(c.gold) + r[2]; say(c, `You sell ${it} for ${r[2]} Shards (${c.gold}).`); },
  fpass(c, i){ const st = cur(c); if(!st || st.t !== 'harbor') return; const p = (st.pass || [])[num(i)]; if(!p || num(c.gold) < p[1]) return; nxt(c, [{t:'goto', to:String(p[2])}]); },
  fbuyship(c, t){ const st = cur(c); if(!st || st.t !== 'harbor' || !st.ships || !(t in st.ships) || num(c.gold) < st.ships[t]) return; const el = typeof document !== 'undefined' && document.getElementById('fsname');
    const n = ((el && el.value.trim()) || c._sname || `The ${t}`).slice(0, 28); c.gold = num(c.gold) - st.ships[t]; F(c).shipN = num(F(c).shipN) + 1; ships(c).push({id:'s' + F(c).shipN + '_' + Date.now() % 100000, name:n, type:t, crew:st.crew0 || 'poor', cargo:[], port:st.port}); say(c, `You buy the ${t.toLowerCase()} ${n} for ${st.ships[t]} Shards.`); },
  fsellship(c, id){ const st = cur(c); if(!st || st.t !== 'harbor') return; const i = ships(c).findIndex(s => s.id === id && s.port === st.port); if(i < 0) return; const s = ships(c)[i], v = Math.floor(num((st.ships || {})[s.type]) / 2); ships(c).splice(i, 1); c.gold = num(c.gold) + v; say(c, `You sell ${s.name} for ${v} Shards.`); },
  fcrew(c, id){ const st = cur(c); if(!st || st.t !== 'harbor') return; const s = ships(c).find(s => s.id === id && s.port === st.port); if(!s) return; const ci = CREW.indexOf(s.crew), up = (st.crewUp || [])[ci]; if(up == null || num(c.gold) < up) return; c.gold = num(c.gold) - up; s.crew = CREW[ci + 1]; say(c, `${s.name}'s crew is now ${s.crew}.`); },
  fcargo(c, v){ const st = cur(c); if(!st || st.t !== 'harbor' || !st.cargo) return; const [id, bs, k] = String(v).split('|'); const s = ships(c).find(s => s.id === id && s.port === st.port), pr = st.cargo[k]; if(!s || !pr) return;
    if(bs === 'b'){ if(pr[0] == null || num(c.gold) < pr[0] || cargoN(s) >= SHIPS[s.type]) return; c.gold = num(c.gold) - pr[0]; s.cargo.push(k); say(c, `You buy a Cargo Unit of ${k} for ${pr[0]} Shards.`); }
    else { const j = s.cargo.indexOf(k); if(j < 0 || pr[1] == null) return; s.cargo.splice(j, 1); c.gold = num(c.gold) + pr[1]; say(c, `You sell a Cargo Unit of ${k} for ${pr[1]} Shards.`); } },
  fsail(c, id){ const st = cur(c); if(!st || st.t !== 'harbor' || st.sail == null) return; const s = ships(c).find(s => s.id === id && s.port === st.port); if(!s) return; F(c).aboard = s.id; s.port = null; say(c, `You go aboard ${s.name}.`); nxt(c, [{t:'goto', to:String(st.sail)}]); },
  fhtake(c, i){ const st = cur(c); if(!st || st.t !== 'house') return; const h = (c.houses || {})[st.city]; if(!h || !h.items[num(i)] || inv(c).length >= 12) return; inv(c).push(h.items.splice(num(i), 1)[0]); },
  fhleave(c, i){ const st = cur(c); if(!st || st.t !== 'house') return; const h = (c.houses || {})[st.city]; if(!h || !inv(c)[num(i)]) return; h.items.push(inv(c).splice(num(i), 1)[0]); },
  fhgold(c, v){ const st = cur(c); if(!st || st.t !== 'house') return; const h = (c.houses || {})[st.city]; if(!h) return; const a = c._amt != null ? num(c._amt) : amt('fhamt'); if(v === 'in' && a <= num(c.gold)){ c.gold -= a; h.gold = num(h.gold) + a; } if(v === 'out' && a <= num(h.gold)){ h.gold -= a; c.gold = num(c.gold) + a; } },
  fhrest(c){ const st = cur(c); if(!st || st.t !== 'house') return; chgStam(c, 999, {why:'rest in your town house'}); },
  fbank(c, v){ const st = cur(c); if(!st || st.t !== 'bank') return; const a = c._amt != null ? num(c._amt) : amt('fbamt'); if(!a) return;
    if(v === 'in' && a <= num(c.gold)){ c.gold -= a; c.bank = num(c.bank) + a; say(c, `You bank ${a} Shards (${c.bank} banked).`); }
    if(v === 'out' && a <= num(c.bank)){ const fee = Math.ceil(a / 10); c.bank -= a; c.gold = num(c.gold) + a - fee; say(c, `You withdraw ${a} Shards; the guild keeps ${fee} (${c.gold} carried).`); } },
  finv(c, v){ const st = cur(c); if(!st || st.t !== 'invest') return; c.invest = c.invest || {}; const g = st.guild;
    if(v === 'in'){ const a = Math.floor((c._amt != null ? num(c._amt) : amt('fiamt')) / 100) * 100; if(!a || a > num(c.gold)) return; c.gold -= a; c.invest[g] = num(c.invest[g]) + a; say(c, `You invest ${a} Shards with the guild (${c.invest[g]} invested).`); }
    else { const a = num(c.invest[g]); if(!a) return; c.invest[g] = 0; c.gold = num(c.gold) + a; say(c, `You withdraw your investment of ${a} Shards.`); } },
  fuse(c, i){ const it = inv(c)[num(i)], u = it && useOf(c, it); if(!u || !c.g || c.g.over) return; if(u.if && !test(c, u.if)) return;
    const m = String(it).match(/x\s*(\d+)$/); if(m && num(m[1]) > 1) inv(c)[num(i)] = it.replace(/x\s*\d+$/, 'x ' + (num(m[1]) - 1)); else if(!u.keep) inv(c).splice(num(i), 1);
    say(c, `You use the ${iname(it)}.`); if(u.ep) chgStam(c, u.ep, {why:iname(it)}); if(u.fn) u.fn(c, H); run(c); },
  frule(c, v){ const [k, o] = String(v).split(':'); const R = (book(c) || B()[keyFor(c)] || {}).rulings || []; if(!R.some(r => r.k === k) || !['a','b'].includes(o)) return; const f = F(c); f.rul = f.rul || {}; f.rul[k] = o; if(c.g) say(c, `Ruling: ${R.find(r => r.k === k)[o]}.`); },
  frewind(c, i){ if(!c.g || !c.g.over) return; snapBack(c, i); },
  fagain(c){ c.g = null; c.flReady = false; },
  fquit(c){ c.g = null; }
};
window.FLG_EFF = {eff, defense};
return {card, A:Acts, keyFor, start, enter, run, test, stepView, eff, defense,
  label:c => ({l:c.g ? c.g.sec : '', n:'', wm:false}),
  pageFor:(c, np) => { const key = c.g ? c.g.book : keyFor(c), bk = B()[key]; if(!bk || !bk.pdfPage) return 1; return bk.pdfPage(c.g ? c.g.sec : 'start', np); }};
};
