/* Guided play for Joe Dever's Lone Wolf (Kai rules: Combat Skill, Endurance, Kai Disciplines, the Random Number Table
   and the Combat Results Table). Book files (books/lw1.js ...) hold the mechanics of each section; no text from the books
   is reproduced. The hero is the app's Lone Wolf Action Chart: csI/cs, endI/end, disc, wpns, special, inv (Backpack),
   meals, gold. One hero carries forward through the series. */
window.LWG = function(api){
const {esc, rnd, num, rec} = api;
const B = () => window.BOOKS || {};
const book = c => c.g && B()[c.g.book];
const clone = o => JSON.parse(JSON.stringify(o));
const norm = s => String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const say = (c, t) => { c.g.log.unshift(t); c.g.log = c.g.log.slice(0, 80); };
const KAI = ['Camouflage','Hunting','Sixth Sense','Tracking','Healing','Weaponskill','Mindshield','Mindblast','Animal Kinship','Mind Over Matter'];
const WSK = ['Dagger','Spear','Mace','Short Sword','Warhammer','Sword','Axe','Sword','Quarterstaff','Broadsword'];   /* Weaponskill: random number 0-9 */
const K = 'K';
/* the Combat Results Table: CRT[column][random number] = [enemy loses, Lone Wolf loses]; K = killed outright */
const CRT = [
 {1:[0,K],2:[0,K],3:[0,8],4:[0,8],5:[1,7],6:[2,6],7:[3,5],8:[4,4],9:[5,3],0:[6,0]},
 {1:[0,K],2:[0,8],3:[0,7],4:[1,7],5:[2,6],6:[3,6],7:[4,5],8:[5,4],9:[6,3],0:[7,0]},
 {1:[0,8],2:[0,7],3:[1,6],4:[2,6],5:[3,5],6:[4,5],7:[5,4],8:[6,3],9:[7,2],0:[8,0]},
 {1:[0,6],2:[1,6],3:[2,5],4:[3,5],5:[4,4],6:[5,4],7:[6,3],8:[7,2],9:[8,0],0:[9,0]},
 {1:[1,6],2:[2,5],3:[3,5],4:[4,4],5:[5,4],6:[6,3],7:[7,2],8:[8,1],9:[9,0],0:[10,0]},
 {1:[2,5],2:[3,5],3:[4,4],4:[5,4],5:[6,3],6:[7,2],7:[8,2],8:[9,1],9:[10,0],0:[11,0]},
 {1:[3,5],2:[4,4],3:[5,4],4:[6,3],5:[7,2],6:[8,2],7:[9,1],8:[10,0],9:[11,0],0:[12,0]},
 {1:[4,5],2:[5,4],3:[6,3],4:[7,3],5:[8,2],6:[9,2],7:[10,1],8:[11,0],9:[12,0],0:[14,0]},
 {1:[5,4],2:[6,3],3:[7,3],4:[8,2],5:[9,2],6:[10,2],7:[11,1],8:[12,0],9:[14,0],0:[16,0]},
 {1:[6,4],2:[7,3],3:[8,3],4:[9,2],5:[10,2],6:[11,1],7:[12,0],8:[14,0],9:[16,0],0:[18,0]},
 {1:[7,4],2:[8,3],3:[9,2],4:[10,2],5:[11,2],6:[12,1],7:[14,0],8:[16,0],9:[18,0],0:[K,0]},
 {1:[8,3],2:[9,3],3:[10,2],4:[11,2],5:[12,2],6:[14,1],7:[16,0],8:[18,0],9:[K,0],0:[K,0]},
 {1:[9,3],2:[10,2],3:[11,2],4:[12,2],5:[14,1],6:[16,1],7:[18,0],8:[K,0],9:[K,0],0:[K,0]}];
const crtCol = r => r <= -11 ? 0 : r >= 11 ? 12 : r <= -9 ? 1 : r <= -7 ? 2 : r <= -5 ? 3 : r <= -3 ? 4 : r <= -1 ? 5 : r === 0 ? 6 : r <= 2 ? 7 : r <= 4 ? 8 : r <= 6 ? 9 : r <= 8 ? 10 : 11;
const COLS = ['−11 or less','−10/−9','−8/−7','−6/−5','−4/−3','−2/−1','0','+1/+2','+3/+4','+5/+6','+7/+8','+9/+10','+11 or more'];
const rn = () => rnd(10) - 1;   /* a pick from the Random Number Table: 0 to 9 */

/* ---------- the hero ---------- */
const F = c => (c.sf = c.sf || {});
const inv = c => (c.inv = c.inv || []);
const wps = c => (c.wpns = c.wpns || []);
const sps = c => (c.special = c.special || []);
const disc = c => (c.disc = c.disc || []);
const hasD = (c, d) => disc(c).some(x => norm(x) === norm(d));
const nk = s => norm(s).replace(/s$/, '');
const inList = (L, n) => L.findIndex(x => nk(x) === nk(n));
const has = (c, n) => inList(inv(c), n) >= 0 || inList(sps(c), n) >= 0 || inList(wps(c), n) >= 0 || (nk(n) === nk('Meal') && num(c.meals) > 0);
/* some things fill more than one place in the Backpack (Caverns of Kalte: Sleeping Furs 2, Rope 2, Tent 3) */
const isz = (c, n) => { const bk = book(c) || {}; const z = bk.itemSize && bk.itemSize[String(n).toLowerCase()]; return z ? num(z) : 1; };
/* the strength potion: Alether (+2) unless the book names another */
const ALE = c => (book(c) || {}).alether || {item:'Alether', cs:2};
const packCount = c => inv(c).reduce((a, n) => a + isz(c, n), 0) + num(c.meals);
const PACK = 8;
const mark = (c, txt) => { if(!c.g || !c.g.sec || c.g.sec === 'start') return; const M = mapOf(c, c.g.book), s_ = here(c), n = M.n[s_] = M.n[s_] || {v:0, notes:[]}; if(!n.notes.includes(txt)){ n.notes.push(txt); n.notes = n.notes.slice(-5); } };
const mapOf = (c, key) => { c.maps = c.maps || {}; return c.maps[key] = c.maps[key] || {n:{}, e:{}}; };
/* a section the book lists in stay (a death reached from many places) is shown on the map where you were, so its marks go there */
const here = c => { const bk = B()[c.g.book] || {}; return (bk.stay || []).includes(String(c.g.sec)) && c.g.prev ? String(c.g.prev) : c.g.sec; };
function markK(c, k){ if(!c.g || !c.g.sec || c.g.sec === 'start') return; const M = mapOf(c, c.g.book), s = here(c), n = M.n[s] = M.n[s] || {v:0, notes:[]}; n.k = n.k || {}; n.k[k] = 1; }
function chg(c, a, n, o){ o = o || {}; const I = a + 'I', b = num(c[a]); let v = b + n;
  if(o.init){ c[I] = num(c[I]) + n; v = b + n; }
  else if(n > 0 && !o.over && c[I] != null) v = Math.min(v, Math.max(b, num(c[I])));
  c[a] = Math.max(0, v); const nm = a === 'cs' ? 'Combat Skill' : 'Endurance';
  if(c[a] !== b || o.init) say(c, `${nm} ${b} → ${c[a]}${o.init ? ` (its starting value is now ${c[I]})` : ''}${o.why ? ' · ' + o.why : ''}.`);
  else if(n > 0) say(c, `${nm} is already at its starting value (${b}).`); }
const dead = c => num(c.end) <= 0;
function addItem(c, n){ inv(c).push(n); say(c, `You take: ${n}.`); mark(c, n); markK(c, 'find'); }
function dropFrom(c, L, n){ const i = inList(L, n); if(i < 0) return false; const x = L.splice(i, 1)[0]; say(c, `${x} is gone.`); return true; }
function dropAny(c, n){ if(nk(n) === nk('Meal')){ if(num(c.meals) > 0){ c.meals = num(c.meals) - 1; say(c, `A Meal is gone (${c.meals} left).`); return true; } return false; }
  return dropFrom(c, inv(c), n) || dropFrom(c, sps(c), n) || dropFrom(c, wps(c), n); }
const gearLine = c => `Combat Skill ${num(c.cs)}, Endurance ${num(c.end)}`;

/* ---------- tests a choice can carry ---------- */
function test(c, t){
  if(Array.isArray(t)) return t.every(x => test(c, x));
  if(typeof t === 'function') return !!t(c);
  t = String(t); if(t[0] === '!') return !test(c, t.slice(1));
  if(t.includes('|')) return t.split('|').some(x => test(c, x));
  let m;
  if((m = t.match(/^disc:(.+)$/))) return hasD(c, m[1]);
  if((m = t.match(/^has:(.+)$/))) return has(c, m[1]);
  if((m = t.match(/^w:(.+)$/))) return inList(wps(c), m[1]) >= 0;
  if(t === 'armed') return fW(c).length > 0;   /* weapon-like Special Items (the Sommerswerd) count */
  if(t === 'meal') return num(c.meals) > 0;
  if(t === 'pack') return !F(c).noPack;
  if(t === 'packItems') return !F(c).noPack && packCount(c) > 0;
  if((m = t.match(/^f:(.+)$/))) return !!F(c)[m[1]];
  if((m = t.match(/^(gold|end|cs|endI|csI|meals|n:\w+)(>=|<=|>|<|=)(-?\d+)$/))){ const v = m[1].startsWith('n:') ? num(F(c)[m[1].slice(2)]) : num(c[m[1]]); const n = +m[3]; return m[2]==='>=' ? v>=n : m[2]==='<=' ? v<=n : m[2]==='>' ? v>n : m[2]==='<' ? v<n : v===n; }
  if((m = t.match(/^seen:(.+)$/))) return !!(((c.maps||{})[c.g.book]||{n:{}}).n[m[1]]);
  const bk = book(c) || {}; if(bk.test){ const r = bk.test(c, t); if(r !== undefined) return !!r; }
  return false;
}

/* ---------- sections ---------- */
function keyFor(c){ const b = B(), n = norm(c.book); if(!n) return null; for(const k in b){ if(b[k].sys !== 'lw') continue; const t = norm(b[k].title); if(t && (n === t || n.includes(t) || t.includes(n))) return k; } return null; }
function start(c, key){
  const bk = B()[key];
  c.g = {book:key, sec:null, q:[], log:[], fight:null, over:null, end0:num(c.end), gold0:num(c.gold), fought:{}};
  c.path = c.path || []; F(c);
  if(bk.begin) bk.begin(c);
  enter(c, bk.start);
}
function markWait(a){ if(!Array.isArray(a)) return; for(const x of a){ if(!x || typeof x !== 'object') continue;
  if(x.t === 'goto'){ if(/^\d+$/.test(String(x.to))) x.w = 1; continue; }
  if(x.t === 'choose'){ for(const o of x.o || []) if(Array.isArray(o[1])) markWait(o[1].filter(y => y && y.t !== 'goto')); continue; }
  for(const k of ['y','n','win','lose','after']) if(Array.isArray(x[k])) markWait(x[k]);
  if(Array.isArray(x.tbl)) for(const r of x.tbl) markWait(r[2]); if(x.evade && Array.isArray(x.evade.to)) markWait(x.evade.to); } }
function enter(c, id){
  const bk = book(c), sec = bk.S[id];
  if(typeof globalThis.__enterHook === 'function') globalThis.__enterHook(id);
  if(!sec){ say(c, `Section ${id} is missing from the guide. Tell Claude about it.`); c.g.q = []; return; }
  const from = c.g.sec;
  /* Healing: +1 Endurance for each numbered section passed through without combat */
  if(from && from !== 'start' && /^\d+$/.test(String(from)) && hasD(c, 'Healing') && !c.g.fought[from] && !F(c).noHeal && num(c.end) > 0 && num(c.end) < num(c.endI)){ c.end = num(c.end) + 1; say(c, `Healing: +1 Endurance (${c.end}).`); }
  if(id !== 'start' && num(c.end) > 0) snapTake(c, id, gearLine(c));
  /* a stay section has no place of its own: what comes after it is reached from where you were before it */
  c.g.prev = (B()[c.g.book] || {}).stay && (B()[c.g.book].stay || []).includes(String(from)) ? c.g.prev : from; c.g.sec = id; c.g.fight = null; delete c.g.fought[id];
  if(id !== 'start'){ c.path.push(id); c.path = c.path.slice(-400); }
  { const M = mapOf(c, c.g.book); if(!M.n[id]){ M.k = num(M.k) + 1; M.n[id] = {v:0, notes:[], o:M.k}; } M.n[id].v++;
    if(from && from !== id){ const k = from + '>' + id; M.e[k] = (M.e[k]||0) + 1; } }
  let steps = clone(sec.s || []); markWait(steps);
  if(bk.onEnter){ const pre = bk.onEnter(c, id); if(pre && pre.length) steps = pre.concat(steps); }
  say(c, id === 'start' ? (bk.startLine || `You begin ${bk.title}.`) : `Turn to ${id}.`);
  c.g.q = steps; run(c);
}
function finish(c, kind, why){
  const bk = book(c); c.g.over = kind; c.g.q = []; c.g.fight = null;
  c.done = c.done || {}; c.done[c.g.book] = kind;
  const L = api.lib(), lid = bk.id; L[lid] = L[lid] || {}; L[lid].own = true; L[lid].st = kind === 'win' ? 'done' : 'dead';
  if(kind === 'win'){ mark(c, 'end of the book'); say(c, why || `You have come through ${bk.title}.`); }
  else if(kind === 'fail'){ mark(c, 'mission failed'); say(c, why || 'Your mission has failed.'); }
  else { mark(c, 'died here'); markK(c, 'dead'); say(c, why || 'Your adventure ends here.'); }
}
function hurt(c, n, why){ chg(c, 'end', -n, {why}); if(dead(c)){ finish(c, 'dead', 'Your Endurance is gone. Your adventure ends here.'); return true; } return false; }
const needsRn = st => st && st.t === 'rn';
/* the queue of steps for the section: runs until a step needs the reader */
function run(c){
  let guard = 0;
  while(c.g && !c.g.over && c.g.q.length && guard++ < 400){
    const st = c.g.q[0], bk = book(c);
    switch(st.t){
      case 'note': c.g.q.shift(); say(c, st.x); break;
      case 'goto': if(st.w && !st.go) return; c.g.q.shift(); return enter(c, String(st.to));
      case 'end': c.g.q.shift(); return finish(c, st.k || 'dead', st.x);
      case 'end+': c.g.q.shift(); if(hurt(c, num(st.n), st.why)) return; break;
      case 'ep': c.g.q.shift(); if(st.n < 0){ if(hurt(c, -st.n, st.why)) return; } else chg(c, 'end', st.n, {why:st.why, over:st.over, init:st.init}); break;
      case 'cs': c.g.q.shift(); chg(c, 'cs', st.n, {why:st.why, init:st.init}); break;
      case 'gold': { c.g.q.shift(); const b = num(c.gold), v = Math.max(0, Math.min(50, b + st.n)); c.gold = v;
        say(c, st.n >= 0 ? `+${v - b} Gold Crown${v - b === 1 ? '' : 's'}${st.why ? ' · ' + st.why : ''} (${v}${b + st.n > 50 ? '; your Belt Pouch holds only 50' : ''}).` : `You give up ${b - v} Gold Crown${b - v === 1 ? '' : 's'}${st.why ? ' · ' + st.why : ''} (${v} left).`); break; }
      case 'pay': { c.g.q.shift(); const b = num(c.gold); c.gold = Math.max(0, b - st.n); say(c, `You pay ${Math.min(b, st.n)} Gold Crown${st.n === 1 ? '' : 's'} (${c.gold} left).`); break; }
      case 'meal': return;   /* waits for the reader: eat, or go hungry */
      case 'mealAdd': { const left = st.n == null ? 1 : num(st.n); if(left <= 0){ c.g.q.shift(); break; }
        if(F(c).noPack){ c.g.q.shift(); say(c, 'You have no Backpack to carry food in.'); break; }
        if(packCount(c) >= PACK){ c.g.q.unshift({t:'full', n:'Meal', meal:1}); return; }
        c.meals = num(c.meals) + 1; st.n = left - 1; say(c, `+1 Meal (${c.meals}).`); break; }
      case 'item': { const L = [].concat(st.n); if(st._i == null) st._i = 0;
        if(F(c).noPack){ c.g.q.shift(); say(c, `You have no Backpack to carry ${L.join(', ')}.`); break; }
        while(st._i < L.length){ const n = L[st._i]; if(packCount(c) + isz(c, n) > PACK){ c.g.q.unshift({t:'full', n, cnt:1, from:st}); return; } addItem(c, n); st._i++; }
        c.g.q.shift(); break; }
      case 'full': return;   /* the Backpack is full: discard something, or leave the new item */
      case 'special': c.g.q.shift(); for(const n of [].concat(st.n)){ if(((bk || {}).oneOf || []).includes(n) && inList(sps(c), n) >= 0){ say(c, `You already have a ${n}.`); continue; } sps(c).push(n); say(c, `Special Item: ${n}.`); mark(c, n); markK(c, 'find'); if(st.end){ chg(c, 'end', st.end, {init:true, why:n}); } } break;
      case 'weapon': { if(wps(c).length >= 2 && !st._ok) return;   /* two weapons already: drop one, or leave it */
        c.g.q.shift(); wps(c).push(st.n); say(c, `Weapon: ${st.n}.`); mark(c, st.n); markK(c, 'find'); break; }
      case 'drop': c.g.q.shift(); for(const n of [].concat(st.n)) dropAny(c, n); break;
      case 'dropAll': c.g.q.shift(); { const what = st.what || 'pack'; if(what === 'pack' || what === 'all'){ const L = inv(c).slice(); c.inv = []; const m = num(c.meals); c.meals = 0; F(c).noPack = 1; say(c, `Your Backpack is gone${L.length || m ? ': ' + L.concat(m ? [`${m} Meal${m > 1 ? 's' : ''}`] : []).join(', ') : ''}.`); } if(what === 'weapons' || what === 'all'){ const W = wps(c).slice(); c.wpns = []; if(W.length) say(c, `Your weapons are gone: ${W.join(', ')}.`); } if(what === 'all'){ if(num(c.gold)) say(c, `Your gold is gone (${c.gold}).`); c.gold = 0; } } break;
      case 'lose': if(!loseOpts(c, st).length){ c.g.q.shift(); say(c, 'You have nothing there to lose.'); break; } return;   /* the reader picks what to give up */
      case 'getPack': c.g.q.shift(); if(F(c).noPack){ delete F(c).noPack; say(c, 'You have a Backpack again.'); } break;
      case 'flag': c.g.q.shift(); F(c)[st.k] = st.v === undefined ? true : st.v; break;
      case 'unflag': c.g.q.shift(); delete F(c)[st.k]; break;
      case 'count': c.g.q.shift(); F(c)[st.k] = num(F(c)[st.k]) + (st.n == null ? 1 : st.n); break;
      case 'if': c.g.q.shift(); c.g.q.unshift(...(test(c, st.c) ? clone(st.y || []) : clone(st.n || []))); break;
      case 'fn': { c.g.q.shift(); const r = bk.fn[st.f](c, st, H); if(r === 'stop') return; if(Array.isArray(r)){ markWait(r); c.g.q.unshift(...r); } if(c.g.over) return; break; }
      case 'rn': return;
      case 'choose': { const ok = st.o.filter(o => !o[2] || test(c, o[2]));
        if(!ok.length && !st.free){ c.g.q.shift(); if(st.none) c.g.q.unshift(...st.none); else say(c, 'None of these choices fits what you have: there is no way on from here.'); break; }
        if(st.auto && ok.length === 1){ c.g.q.shift(); c.g.q.unshift(...clone(ok[0][1])); break; }
        return; }
      case 'num': return;
      case 'fight': if(!c.g.fight) startFight(c, st); return;
      default: c.g.q.shift();
    }
  }
}
const H = {say:(...a) => say(...a), test:(...a) => test(...a), chg:(...a) => chg(...a), hurt:(...a) => hurt(...a), addItem:(...a) => addItem(...a), dropAny:(...a) => dropAny(...a), has:(...a) => has(...a), hasD:(...a) => hasD(...a), F:(...a) => F(...a), finish:(...a) => finish(...a), rec:(...a) => rec(...a), rn:() => rn(), inv:c => inv(c)};

/* ---------- combat ---------- */
const fSt = c => c.g && c.g.q[0] && c.g.q[0].t === 'fight' ? c.g.q[0] : null;
function startFight(c, st){
  const foes = st.foes.map((x, i) => ({n:x.n, cs:num(x.cs), end:num(x.end), end0:num(x.end), id:i, mbImmune:!!x.mbImmune, undead:!!x.undead}));
  c.g.fight = {foes, rnd:0, won:0, lost:0, last:null, cur:0, mode:st.mode || 'seq', yLost:0, end0:num(c.end)};
  c.g.fought[c.g.sec] = 1;
  if(st.w0 && inList(wps(c), st.w0) >= 0) c.g.fight.w = st.w0;
  say(c, `Fight: ${foes.map(x => `${x.n} (Combat Skill ${x.cs}, Endurance ${x.end})`).join(', ')}.`);
  markK(c, 'fight');
}
const alive = f => f.foes.filter(x => x.end > 0);
const curFoe = f => (f.mode === 'seq' ? alive(f)[0] : f.foes[f.cur] && f.foes[f.cur].end > 0 ? f.foes[f.cur] : alive(f)[0]);
/* the weapon in your hand: the one you chose, else your Weaponskill weapon, else the first you carry */
const fW = c => { const bk = book(c) || {}; return wps(c).concat(bk.extraWeapons ? bk.extraWeapons(c) : []); };
function handWeapon(c, f){ const W = fW(c); if(!W.length) return null; if(f && f.w && inList(W, f.w) >= 0) return W[inList(W, f.w)];
  if(hasD(c, 'Weaponskill') && c.wsW){ const i = W.findIndex(w => wsMatch(c, w)); if(i >= 0) return W[i]; } return W[0]; }
const wsMatch = (c, w) => !!c.wsW && (nk(w) === nk(c.wsW) || (book(c) && book(c).wsAlias && book(c).wsAlias(c, w) === c.wsW));
/* every point added to or taken from your Combat Skill in this fight, with its reason */
function csParts(c, st, x){ const f = c.g.fight, bk = book(c) || {}, P = [['Combat Skill', num(c.cs)]];
  const w = st.only || (st.unarmed ? null : handWeapon(c, f));
  if(!w && !st.noUnarmedPenalty) P.push(['No weapon', -4]);
  if(w && hasD(c, 'Weaponskill') && wsMatch(c, w)) P.push([`Weaponskill (${w})`, 2]);
  if(hasD(c, 'Mindblast') && !st.mbImmune && !(x && x.mbImmune) && !st.noMB) P.push(st.mbHalf ? ['Mindblast (partly immune)', 1] : ['Mindblast', 2]);
  if(f && f.alether) P.push(['Alether', num(f.alether) > 1 ? num(f.alether) : 2]);
  if(st.firstCS && f && f.rnd === 0) P.push([st.firstWhy || 'First round', num(st.firstCS)]);
  if(st.mindCS && !hasD(c, 'Mindshield') && !(st.mindLate && f && f.rnd === 0)) P.push(['Its Mindforce (no Mindshield)', -num(st.mindCS)]);
  if(st.csMod) P.push([st.csWhy || 'This fight', num(st.csMod)]);
  if(bk.fightAdj){ const extra = bk.fightAdj(c, st, f, x, w) || []; for(const e of extra) P.push(e); }
  return P; }
const csNow = (c, st, x) => csParts(c, st, x).reduce((a, p) => a + p[1], 0);
const ratioNow = (c, st, x) => csNow(c, st, x) - num(x.cs);
/* one round: you pick a random number; the Combat Results Table gives both losses */
function fightRound(c, forced, evading){
  const st = fSt(c), f = c.g.fight; if(!st || !f) return; const x = curFoe(f); if(!x) return;
  const n = forced != null ? forced : rn(), r = ratioNow(c, st, x), col = crtCol(r), res = CRT[col][n];
  f.rnd++; rec('Random number', [], 10, n, `Combat Ratio ${r >= 0 ? '+' : ''}${r}`);
  let eL = res[0], yL = res[1];
  if(st.youTake && yL !== K) yL = Math.round(yL * st.youTake);
  if(st.safe && f.rnd <= num(st.safe)) yL = 0;   /* the foe cannot fight back yet */
  /* lossPick: a loss is not taken from your Endurance; instead you pick a number (Caverns of Kalte: the Javek's fangs on your padded arm) */
  let pick = null; if(st.lossPick && !evading && (yL === K || yL > 0)){ pick = yL === K ? 'K' : yL; yL = 0; }
  const parts = [];
  if(evading){ eL = 0; }
  if(eL === K){ parts.push(`${x.n} is killed outright`); x.end = 0; }
  else if(eL){ const bk0 = book(c) || {}, mul = (st.foeTake || 1) * (bk0.foeMul ? num(bk0.foeMul(c, st, x, st.only || handWeapon(c, f))) || 1 : 1), d = mul !== 1 ? Math.round(eL * mul) : eL; x.end = Math.max(0, x.end - d); parts.push(`${x.n} −${d} (${x.end})`); }
  else parts.push(evading ? `you ignore ${x.n}'s losses as you escape` : `${x.n} takes no loss`);
  f.last = {n, r, col, eL, yL, foe:x.n};
  /* a contest (arm-wrestling and the like): reaching 0 loses the match, not your life, and your Endurance comes back afterwards */
  if(st.contest && (yL === K || num(c.end) - yL <= 0)){ say(c, `Round ${f.rnd}: random number ${n}: ${parts.join('; ')}; you lose the contest.`); c.end = f.end0; return endFight(c, st.lose || []); }
  if(yL === K){ c.end = 0; parts.push('you are killed outright'); say(c, `Round ${f.rnd}: random number ${n}, Combat Ratio ${r >= 0 ? '+' : ''}${r}: ${parts.join('; ')}.`); c.g.fight = null; return finish(c, 'dead', 'The Combat Results Table shows K: you are killed outright.'); }
  if(yL){ c.end = Math.max(0, num(c.end) - yL); f.yLost += yL; parts.push(`you −${yL} (${c.end})`); } else parts.push('you take no loss');
  say(c, `Round ${f.rnd}: random number ${n}, Combat Ratio ${r >= 0 ? '+' : ''}${r}: ${parts.join('; ')}${pick != null ? ` (the ${pick} you would lose goes to ${st.lossPick.where || 'your guard'})` : ''}.`);
  if(pick != null){ if(x.end <= 0) f.won++; const P_ = {t:'rn', q:st.lossPick.q, tbl:clone(st.lossPick.tbl)}; markWait([P_]);
    if(!alive(f).length) return endFight(c, [P_].concat(clone(st.win || [])));
    c.g.q.unshift(P_); return run(c); }
  if(st.mindforce && !hasD(c, 'Mindshield') && x.end > 0 && !evading){ c.end = Math.max(0, num(c.end) - num(st.mindforce)); say(c, `${x.n}'s Mindforce: −${st.mindforce} Endurance (${c.end}); you have no Mindshield.`); }
  if(dead(c)){ c.g.fight = null; return finish(c, 'dead', st.deathX || 'You fall in the fight. Your adventure ends here.'); }
  if(x.end <= 0){ f.won++; say(c, `${x.n} is dead.`); }
  const bk = book(c);
  if(st.onRound && bk.fn[st.onRound]){ const out = bk.fn[st.onRound](c, st, f, H); if(Array.isArray(out)) return endFight(c, out); }
  /* a loss that sends you elsewhere counts even in the round you run away (Caverns of Kalte: the Kalkoth's venom) */
  if(st.loseAt && f.yLost >= num(st.loseAt)) return endFight(c, st.loseAtTo || []);
  if(evading) return endFight(c, st.evade.to);
  /* winIn: a win within that many rounds goes to win, a slower one to winLate */
  if(!alive(f).length){ if(st.contest) c.end = f.end0; return endFight(c, st.winIn && f.rnd > num(st.winIn) ? (st.winLate || []) : (st.win || [])); }
  if(st.winAt && x.end <= num(st.winAt)) return endFight(c, st.winAtTo || st.win || []);
  if(st.rounds && f.rnd >= st.rounds) return endFight(c, st.after || []);
}
function endFight(c, steps){ const f = c.g.fight; c.g.lastFight = f ? {rnd:f.rnd} : null; c.g.fight = null; c.g.q.shift(); const s = clone([].concat(steps || [])); markWait(s); c.g.q.unshift(...s); run(c); }

/* ---------- views ---------- */
const L = (t, sub) => `<p class="gq">${t}</p>${sub ? `<p class="hint" style="margin-top:4px">${sub}</p>` : ''}`;
function rnBtn(a, label, v, hint){ return `<button class="dicebtn rnbtn" data-a="${a}"${v != null ? ` data-v="${esc(v)}"` : ''} data-n="1"><span class="dtray"><span class="rntile">0–9</span></span><span class="dlab">${esc(label)}</span><span class="dhint">${esc(hint || 'Tap to pick a number from the Random Number Table')}</span></button>`; }
function lastPick(c){ const f = c.g && c.g.fight && c.g.fight.last, p = c.g && c.g.lastRn; const x = f || p; if(!x) return '';
  return `<div class="groll"><div class="sudice"><span class="rntile big">${x.n}</span></div><p class="hint">${f ? `Random number ${f.n} at Combat Ratio ${f.r >= 0 ? '+' : ''}${f.r} (column ${COLS[f.col]}): ${f.foe} loses ${f.eL === K ? 'all (K)' : f.eL}, you lose ${f.yL === K ? 'all (K)' : f.yL}` : esc(p.label)}</p></div>`; }
const barH = (v, mx, cls) => { const p = mx > 0 ? Math.max(0, Math.min(100, Math.round(100 * v / mx))) : 0; return `<span class="bbar ${cls||''}${p<=25?' low':''}"><i style="width:${p}%"></i></span>`; };
function fightView(c, st){
  const f = c.g.fight, x = curFoe(f); if(!x) return '';
  const parts = csParts(c, st, x), mine = parts.reduce((a, p) => a + p[1], 0), r = mine - x.cs;
  const youRow = `<div class="bfoe"><span class="bn">Endurance <small>Combat Skill ${mine}</small></span>${barH(num(c.end), num(c.endI) || num(c.end), 'you')}<span class="bv">${num(c.end)}<small>/${num(c.endI)}</small></span></div>`;
  const foeRow = y => `<div class="bfoe${y.end <= 0 ? ' out' : ''}"><span class="bn">${esc(y.n)} <small>Combat Skill ${y.cs}</small></span>${barH(Math.max(0, y.end), y.end0)}<span class="bv">${Math.max(0, y.end)}<small>/${y.end0}</small></span></div>`;
  const card = `<div class="bcard"><div class="bside"><div class="bhead">${esc(c.name || 'Lone Wolf')}</div>${youRow}<div class="bas"><small>Combat Ratio</small>${r >= 0 ? '+' : ''}${r}</div></div><div class="bvs">vs</div><div class="bside"><div class="bhead">${f.foes.length > 1 ? 'Your foes' : 'Your foe'}</div>${f.foes.map(foeRow).join('')}</div></div>`;
  const W = fW(c), w = st.only || handWeapon(c, f);
  const wsel = W.length > 1 && !st.noWeapon && !st.only ? `<div class="acts"><span class="hint" style="margin:0">Fight with:</span>${W.map(y => `<button class="chip${y === w ? ' on' : ''}" data-a="lwwield" data-v="${esc(y)}">${esc(y)}</button>`).join('')}</div>` : '';
  const notes = [st.note, `Your Combat Skill: ${parts.map(p => `${p[0]} ${p[1] >= 0 && p !== parts[0] ? '+' : ''}${p[1]}`).join(', ')} = ${mine}.`, st.mindforce && !hasD(c, 'Mindshield') ? `Its Mindforce costs you ${st.mindforce} Endurance each round (Mindshield would stop it).` : '', st.rounds ? `The fight lasts ${st.rounds === 1 ? 'one round' : st.rounds + ' rounds'} at most.` : ''].filter(Boolean);
  const canEvade = st.evade && f.rnd >= num(st.evade.after);
  return `<div class="gfight"><p class="gfoe"><b>Combat</b>${f.rnd ? ` · round ${f.rnd}` : ''}</p>${card}<p class="hint">${notes.map(esc).join(' ')}</p>${wsel}
    ${rnBtn('lwfight', f.rnd ? 'Fight the next round' : 'Fight the first round', null, `Pick a random number; Combat Ratio ${r >= 0 ? '+' : ''}${r} (column ${COLS[crtCol(r)]})`)}
    ${!f.rnd && !f.alether && !st.noPotion && inList(inv(c), ALE(c).item) >= 0 ? `<div class="acts"><button data-a="lwalether">Drink the ${esc(ALE(c).item)} first (+${ALE(c).cs} Combat Skill for this fight)</button></div>` : ''}
    ${canEvade ? `<div class="acts"><button data-a="lwevade">${esc(st.evade.label || 'Evade')}${f.rnd ? ' (one more round: only you can lose Endurance)' : ''}</button></div>` : ''}</div>`;
}
function stepView(c){
  const g = c.g, st = g.q[0];
  if(g.over){ const bk = book(c), nx = g.over === 'win' && bk.next && B()[bk.next];
    return `<p class="gover ${g.over === 'win' ? 'won' : ''}">${esc(g.log[0] || '')}</p>${g.over !== 'win' ? recap(c) : ''}${summary(c)}<div class="acts">${nx ? `<button class="go big" data-a="lwnext">Go on to ${esc(nx.title)}</button>` : ''}${g.over !== 'win' ? `<button class="go big" data-a="lwagain">Start ${esc(bk.title)} again with a new Lone Wolf</button>` : ''}<button data-a="lwquit">Close this run</button></div>`; }
  if(g.fight && (!st || st.t === 'fight')) return fightView(c, st);   /* a pick in the middle of a fight (lossPick) shows on its own */
  if(!st) return '<p class="hint">Nothing to do here.</p>';
  switch(st.t){
    case 'rn': return `${L(esc(st.q || 'Pick a number from the Random Number Table'), st.hint ? esc(st.hint) : '')}${rnBtn('lwrn', st.btn || 'Pick a random number', null, st.addHint)}`;
    case 'choose': { const ok = st.o.map((o, i) => [o, i]).filter(([o]) => !o[2] || test(c, o[2]));
      return `${L(esc(st.q || 'What do you do?'), st.sub ? esc(st.sub) : '')}<div class="gopts">${ok.map(([o, i]) => `<button data-a="lwchoose" data-v="${i}"><span>${esc(o[0])}${seenNote(c, o[1])}</span>${o[3] ? `<b>${esc(o[3])}</b>` : ''}</button>`).join('')}</div>`; }
    case 'goto': return `<div class="gopts"><button data-a="lwgoto"><span>Turn to ${esc(String(st.to))}</span></button></div>`;
    case 'meal': { const hunt = hasD(c, 'Hunting') && !st.noHunt;
      return `${L(esc(st.q || 'You must now eat a Meal'), hunt ? 'Hunting: you find food for yourself and need not use a Meal.' : `You have ${num(c.meals)} Meal${num(c.meals) === 1 ? '' : 's'}. With none, you lose 3 Endurance.`)}<div class="gopts">${hunt ? `<button data-a="lweat" data-v="hunt"><span>Hunt for your food</span></button>` : ''}${num(c.meals) > 0 ? `<button data-a="lweat" data-v="1"><span>Eat a Meal</span><b>${num(c.meals) - 1} left</b></button>` : ''}${inList(inv(c), 'Laumspur') >= 0 ? `<button data-a="lweat" data-v="laum"><span>Eat a Meal of Laumspur</span><b>counts as a Meal, +3 Endurance</b></button>` : ''}${!hunt && num(c.meals) <= 0 ? `<button data-a="lweat" data-v="0"><span>You have no food: lose 3 Endurance</span></button>` : ''}${st.extra ? st.extra.map((o, i) => test(c, o[2] || 'f:__x') || !o[2] ? `<button data-a="lweatx" data-v="${i}"><span>${esc(o[0])}</span></button>` : '').join('') : ''}</div>`; }
    case 'full': { const n = st.n; return `${L(`Your Backpack is full (${PACK} things, Meals included)`, `To take ${esc(n)}, discard something you carry, or leave it.`)}<div class="gopts">${inv(c).map(x => `<button data-a="lwdiscard" data-v="${esc(x)}"><span>Discard ${esc(x)}</span></button>`).join('')}${num(c.meals) > 0 ? `<button data-a="lwdiscard" data-v="$meal"><span>Discard a Meal</span></button>` : ''}<button data-a="lwleave"><span>Leave the ${esc(n)}</span></button></div>`; }
    case 'weapon': return `${L(`You can carry only two weapons`, `To take the ${esc(st.n)}, drop one of yours, or leave it.`)}<div class="gopts">${wps(c).map(x => `<button data-a="lwwdrop" data-v="${esc(x)}"><span>Drop the ${esc(x)}</span></button>`).join('')}<button data-a="lwwleave"><span>Leave the ${esc(st.n)}</span></button></div>`;
    case 'lose': { const o = loseOpts(c, st), left = num(st.n || 1) - num(st.done);
      if(!o.length) return `${L(esc(st.q || 'Choose what you lose'), 'You have nothing left to give up.')}<div class="gopts"><button data-a="lwloseskip"><span>Go on</span></button></div>`;
      return `${L(esc(st.q || 'Choose what you lose'), `${left} more.`)}<div class="gopts">${o.map(x => `<button data-a="lwlose" data-v="${esc(x)}"><span>${esc(x === '$meal' ? `A Meal (${num(c.meals)})` : x)}</span></button>`).join('')}</div>`; }
    case 'num': return `${L(esc(st.q), st.hint ? esc(st.hint) : '')}<div class="acts"><input type="number" inputmode="numeric" id="lwnum" min="${st.min||0}" max="${st.max||999}" style="max-width:9em"><button class="go big" data-a="lwnum">${esc(st.btn || 'OK')}</button></div>`;
  }
  return '';
}
function loseOpts(c, st){ const w = st.what || 'pack'; let o = [];
  if(w === 'pack' || w === 'any') o = o.concat(inv(c)).concat(num(c.meals) > 0 ? ['$meal'] : []);
  if(w === 'weapon' || w === 'any') o = o.concat(wps(c));
  if(w === 'wield') o = o.concat(fW(c));   /* weapons and weapon-like Special Items (the one you struck with) */
  if(w === 'special' || w === 'any') o = o.concat(sps(c).filter(x => !(st.keep || []).includes(x)));
  return [...new Set(o)]; }
function seenNote(c, steps){ const to = (steps || []).find(x => x && x.t === 'goto'); if(!to) return ''; const M = ((c.maps || {})[c.g.book] || {n:{}}).n[String(to.to)]; return M ? `<small class="gknow">You have been here before</small>` : ''; }

/* the last few sections you arrived at, kept so that after a death you can go back and try again */
const SNAPS = 6;
function snapTake(c, id, line){ const g = c.g; if(!g) return; const Ls = g.snaps || [];
  if(Ls.length && Ls[Ls.length-1].sec === String(id) && Ls[Ls.length-1].n === (c.path||[]).length) return;
  const d = JSON.stringify(c, (k, v) => (k === 'maps' || k === 'snaps') ? undefined : v);
  Ls.push({sec:String(id), line, n:(c.path||[]).length, d}); g.snaps = Ls.slice(-SNAPS); }
function snapBack(c, i){ const g = c.g, Ls = (g && g.snaps) || [], x = Ls[num(i)]; if(!x) return false; const keep = Ls.slice(0, num(i)), maps = c.maps, d = JSON.parse(x.d);
  for(const k of Object.keys(c)) if(k !== 'maps') delete c[k]; Object.assign(c, d); c.maps = maps; c.g.snaps = keep; say(c, `You go back to section ${x.sec} and try again.`); enter(c, x.sec); return true; }
const doomSec = (c, id) => { const sec = book(c).S[id]; const st = sec && sec.s; if(!Array.isArray(st) || !st.length) return false; return st.some(x => x && x.t === 'end') && st.every(x => x && ['note','end','flag','unflag','ep','cs','drop'].includes(x.t)); };
function recap(c){ const g = c.g, Ls = (g.snaps || []).map((x, i) => Object.assign({i}, x)).filter(x => !doomSec(c, x.sec)).reverse(), ev = g.log.slice(0, 10).reverse();
  const trail = (c.path || []).slice(-8).map(esc);
  return `<div class="grecap"><h4>How it happened</h4><ol class="glast">${ev.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${trail.length ? `<p class="hint">Your last steps: ${trail.join(' → ')}</p>` : ''}
  ${Ls.length ? `<h4>Go back and try again</h4><p class="hint">Back to where you stood as you arrived; the random numbers fall afresh.</p><div class="gopts">${Ls.map((x, j) => `<button data-a="lwrewind" data-v="${x.i}"><span>${j === 0 ? 'Try section ' + esc(x.sec) + ' again' : 'Back to section ' + esc(x.sec)}</span><b>${esc(x.line)}</b></button>`).join('')}</div>` : ''}</div>`; }
function summary(c){ const g = c.g; const rows = [['Sections', new Set((c.path || []).slice(-400)).size], ['Scores', `Combat Skill ${num(c.cs)}, Endurance ${num(c.end)} of ${num(c.endI)}`], ['Gold Crowns', `${num(c.gold)}`], ['Weapons', wps(c).map(esc).join(', ') || 'none'], ['Backpack', inv(c).concat(num(c.meals) ? [`${c.meals} Meal${c.meals > 1 ? 's' : ''}`] : []).map(esc).join(', ') || 'empty'], ['Special Items', sps(c).map(esc).join(', ') || 'none']];
  return `<div class="gsum">${rows.map(([k, v]) => `<div class="crow"><span class="ck">${k}</span><span class="cv">${v}</span></div>`).join('')}</div>`; }
function rulingsPanel(c){ const R = (book(c) || {}).rulings || []; if(!R.length) return ''; const cur = (F(c).rul || {});
  return `<details class="grules"><summary>Rulings (${R.length}): where the book can be read two ways</summary>${R.map(r => { const v = cur[r.k] || 'a'; return `<div class="grule"><p class="gq" style="font-size:16px">${esc(r.q)}</p>${r.why ? `<p class="hint">${esc(r.why)}</p>` : ''}<div class="gopts">${['a','b'].map(k => `<button data-a="lwrule" data-v="${r.k}:${k}"${v === k ? ' class="on"' : ''}><span>${esc(r[k])}</span>${v === k ? '<b>In use</b>' : ''}</button>`).join('')}</div></div>`; }).join('')}</details>`; }
const rulOf = (c, k) => ((F(c).rul || {})[k]) || 'a';

/* ---------- setting out: a new Lone Wolf, or one carried over from the last book ---------- */
function rollHero(c, bk){ const a = rn(), b = rn(); c.csI = c.cs = 10 + a; c.endI = c.end = 20 + b;
  rec('Combat Skill: random number + 10', [], 10, 10 + a); rec('Endurance: random number + 20', [], 10, 20 + b); c.lwRolled = true; c.disc = []; c.wsW = ''; c.wpns = (bk.kit && bk.kit.wpns || ['Axe']).slice(); c.special = (bk.kit && bk.kit.special || []).slice(); c.inv = (bk.kit && bk.kit.inv || []).slice(); c.meals = bk.kit && bk.kit.meals != null ? bk.kit.meals : 1;
  const g0 = bk.kit && bk.kit.gold0 != null ? num(bk.kit.gold0) : 0, g = rn(); c.gold = g0 + g; c.lwGold = g; c.lwGold0 = g0; c.lwGoldC = null; rec(`Gold Crowns: random number${g0 ? ' + ' + g0 : ''}`, [], 10, g0 + g); c.lwFind = null; c.sf = {}; c.done = {}; c.maps = c.maps || {}; c.lwCarry = null; c.lwNew = ''; c.lwArm = []; c.lwDrop = [];
  if(bk.findTable){ const n = rn(); c.lwFind = n; const it = bk.findTable[n]; c.lwFindName = it[0]; applyFind(c, it); } }
function applyFind(c, it){ const [n, kind, x] = it; if(kind === 'weapon') c.wpns.push(n); else if(kind === 'special'){ c.special.push(n); if(typeof x === 'number' && x){ c.endI = num(c.endI) + x; c.end = num(c.end) + x; } } else if(kind === 'meals') c.meals = num(c.meals) + x; else if(kind === 'gold') c.gold = Math.min(50, num(c.gold) + x); else c.inv.push(n); }
const wonLW = c => c.campaign && c.done && Object.keys(c.done).some(k => B()[k] && B()[k].sys === 'lw' && c.done[k] === 'win');
/* carrying Lone Wolf on: Combat Skill, Endurance (at full), Disciplines, Weapons and Special Items, plus the book's gold pouch */
function prepCarry(c, bk, key){ c.end = num(c.endI); const g0 = bk.kit && bk.kit.gold0 != null ? num(bk.kit.gold0) : 0, g = rn(); c.lwGold = g; c.lwGold0 = g0; c.lwGoldC = num(c.gold); rec(`Gold Crowns: random number${g0 ? ' + ' + g0 : ''}`, [], 10, g0 + g); c.gold = Math.min(50, num(c.gold) + g0 + g);
  if(bk.carry && bk.carry.pack === 'reset'){ c.inv = (bk.kit && bk.kit.inv || []).slice(); c.meals = bk.kit && bk.kit.meals != null ? bk.kit.meals : 0; }
  for(const it of (bk.kit && bk.kit.special) || []) if(inList(sps(c), it) < 0) c.special.push(it);
  if(bk.carry && bk.carry.fn) bk.carry.fn(c);
  c.lwCarry = key; c.lwDisc0 = disc(c).length; c.lwNew = ''; c.lwArm = []; c.lwDrop = []; c.sf = {}; c.lwFind = null; c.lwFindName = ''; c.lwRolled = true; c.lwFor = key; }
function armouryView(c, bk){ const A = bk.armoury; if(!A) return ''; const pick = num(A.pick || 2), ch = c.lwArm || [], W = wps(c);
  const keepW = W.filter(w => !(c.lwDrop || []).includes(w)).length, newW = ch.filter(i => A.items[i][1] === 'weapon').length;
  return `<h3>${esc(A.title || 'Equipment')}</h3><p class="hint">${esc((c.lwCarry ? A.hint : A.hintNew) || `Take any ${pick === 2 ? 'two' : pick}.`)} ${ch.length < pick ? `${pick - ch.length} left to choose.` : 'All chosen.'}</p>
    <div class="gopts">${A.items.map((it, i) => { const on = ch.includes(i); return `<button data-a="lwarm" data-v="${i}"${on ? ' class="on"' : ''}${!on && ch.length >= pick ? ' disabled' : ''}><span>${esc(it[0])}${it[3] ? ` <small>${esc(it[3])}</small>` : ''}</span>${on ? '<b aria-label="chosen">✓</b>' : ''}</button>`; }).join('')}</div>
    ${W.length && (newW || (c.lwDrop || []).length) ? `<p class="hint">You may carry only two weapons.${keepW + newW > 2 ? ' Hand in one of yours to take another.' : ''}</p><div class="gopts">${W.map(w => { const d = (c.lwDrop || []).includes(w); return `<button data-a="lwarmdrop" data-v="${esc(w)}"${d ? ' class="on"' : ''}><span>${d ? 'Handing in' : 'Hand in'} the ${esc(w)}</span>${d ? '<b aria-label="chosen">✓</b>' : ''}</button>`; }).join('')}</div>` : ''}`; }
const armOK = (c, bk) => { const A = bk.armoury; if(!A) return true; const ch = c.lwArm || []; if(ch.length !== num(A.pick || 2)) return false; return wps(c).filter(w => !(c.lwDrop || []).includes(w)).length + ch.filter(i => A.items[i][1] === 'weapon').length <= 2; };
/* where the Gold Crowns came from: random number (+ the book's amount), plus any carried from the last book; 50 at most */
const goldNote = c => { const p = `random number ${c.lwGold}${num(c.lwGold0) ? ` + ${num(c.lwGold0)}` : ''}`; return c.lwGoldC != null ? ` (${c.lwGoldC} carried + ${num(c.lwGold) + num(c.lwGold0)} in the pouch: ${p}${num(c.lwGoldC) + num(c.lwGold) + num(c.lwGold0) > 50 ? '; 50 at most' : ''})` : ` (${p})`; };
function heroRows(c, past){ return [['Combat Skill', `${c.csI}`], ['Endurance', `${c.endI}`], ['Gold Crowns', `${c.gold}${past || c.lwGold == null ? '' : goldNote(c)}`], ['Weapons', wps(c).join(', ') || 'none'], ['Backpack', inv(c).concat(c.meals ? [`${c.meals} Meal${c.meals > 1 ? 's' : ''}`] : []).join(', ') || 'empty'], ['Special Items', sps(c).join(', ') || 'none'], !past && c.lwFindName ? ['Found in the ruins', `${c.lwFindName} (random number ${c.lwFind})`] : null].filter(Boolean); }
const rowsHtml = rows => `<div class="gsum">${rows.map(([k, v]) => `<div class="crow"><span class="ck">${esc(k)}</span><span class="cv">${esc(v)}</span></div>`).join('')}</div>`;
function setupView(c, key){
  const bk = B()[key]; if(!bk) return '';
  if(c.lwCarry === key) return carryView(c, bk);
  if(wonLW(c) && bk.carry && !c.lwFresh){ const prev = Object.keys(c.done).filter(k => B()[k] && B()[k].sys === 'lw' && c.done[k] === 'win').map(k => B()[k].title).pop();
    return `${L('Carry Lone Wolf on?', `Your Lone Wolf finished ${esc(prev)}. Carry him on, with his Combat Skill, Endurance, Kai Disciplines, Weapons and Special Items, or start this book with a new Lone Wolf.`)}${rowsHtml(heroRows(c, true))}<div class="gopts"><button data-a="lwcarry"><span>Carry Lone Wolf on</span></button><button data-a="lwfresh"><span>Start with a new Lone Wolf</span></button></div>`; }
  if(!c.lwRolled || c.lwFor !== key){ return `${L('A new Lone Wolf', `Your Combat Skill is a random number + 10, your Endurance a random number + 20. You also pick your Gold Crowns${bk.findTable ? ' and the item you find in the ruins' : ''}.`)}<div class="acts"><button class="go big" data-a="lwroll">Pick your numbers</button></div>`; }
  const D = disc(c), need = num(bk.discCount || 5), ws = hasD(c, 'Weaponskill');
  return `${rowsHtml(heroRows(c))}
    <div class="acts"><button data-a="lwroll">Pick again</button></div>
    <h3>Choose your Kai Disciplines</h3><p class="hint">Pick ${need}. ${D.length < need ? `${need - D.length} left to choose.` : 'All chosen.'}</p>
    <div class="gopts">${KAI.map(k => { const on = D.includes(k); return `<button data-a="lwdisc" data-v="${esc(k)}"${on ? ' class="on"' : ''}${!on && D.length >= need ? ' disabled' : ''}><span>${esc(k)}</span>${on ? '<b aria-label="chosen">✓</b>' : ''}</button>`; }).join('')}</div>
    ${ws ? `<p class="hint">Weaponskill: ${c.wsW ? `your weapon is the <b>${esc(c.wsW)}</b> (random number ${c.wsN}): +2 Combat Skill when you fight with it.` : 'picking your weapon…'}</p>` : ''}
    ${armouryView(c, bk)}
    <div class="acts"><button class="go big" data-a="lwstart"${D.length === need && (!ws || c.wsW) && armOK(c, bk) ? '' : ' disabled'}>Set out</button></div>`;
}
function carryView(c, bk){ const D = disc(c), ws = c.lwNew === 'Weaponskill';
  return `${L(`Lone Wolf goes on to ${esc(bk.title)}`, `${esc(bk.carry && bk.carry.note || 'Your Combat Skill, Endurance, Kai Disciplines, Weapons and Special Items carry over.')} Your Endurance is back to full.`)}${rowsHtml(heroRows(c))}
    <h3>Choose one more Kai Discipline</h3><p class="hint">You have ${esc(D.filter(k => k !== c.lwNew).map(k => k === 'Weaponskill' && c.wsW ? `Weaponskill (${c.wsW})` : k).join(', '))}.</p>
    <div class="gopts">${KAI.filter(k => !D.includes(k) || k === c.lwNew).map(k => { const on = k === c.lwNew; return `<button data-a="lwdisc" data-v="${esc(k)}"${on ? ' class="on"' : ''}${!on && c.lwNew ? ' disabled' : ''}><span>${esc(k)}</span>${on ? '<b aria-label="chosen">✓</b>' : ''}</button>`; }).join('')}</div>
    ${ws ? `<p class="hint">Weaponskill: ${c.wsW ? `your weapon is the <b>${esc(c.wsW)}</b> (random number ${c.wsN}).` : 'picking your weapon…'}</p>` : ''}
    ${armouryView(c, bk)}
    <div class="acts"><button class="go big" data-a="lwstart"${c.lwNew && armOK(c, bk) ? '' : ' disabled'}>Set out</button></div>`; }
function applyArmoury(c, bk){ const A = bk.armoury; if(!A) return; for(const w of c.lwDrop || []) dropFrom(c, c.wpns, w);
  for(const i of c.lwArm || []){ const it = A.items[i]; if(it[1] === 'special' && it[2] && typeof it[2] === 'object'){ c.special.push(it[0]); } else applyFind(c, it); } c.lwArm = []; c.lwDrop = []; }

function card(c){
  const key = c.g ? c.g.book : keyFor(c), bk = B()[key]; if(!bk) return '';
  const map = api.mapView ? api.mapView(c, key) : '';
  if(!c.g) return `<section class="pn guide"><h2>Guided play</h2>${api.cover ? api.cover(key) : ''}${setupView(c, key)}${map}</section>`;
  const g = c.g, ss = g.sec === 'start' ? 'Before you begin' : 'Section ' + esc(String(g.sec).replace(/[a-z]+$/, ''));
  return `<section class="pn guide"><div class="ghd"><h2>${ss}</h2><span class="ghl">${Object.keys(((c.maps||{})[g.book]||{n:{}}).n).length > 1 ? '<button class="link" data-a="gtomap">Map</button>' : ''}</span></div>
  ${g.sec === 'start' && api.cover ? api.cover(key) : ''}<div class="gstep">${stepView(c)}</div>${lastPick(c)}
  ${g.log.length ? `<ol class="grecent">${g.log.slice(0, 3).map(l => `<li>${esc(l)}</li>`).join('')}</ol>` : ''}
  ${status(c)}${rulingsPanel(c)}${map}</section>`;
}
function status(c){ const bk = book(c) || {}, rows = [['Endurance', `${num(c.end)} of ${num(c.endI)}`], ['Combat Skill', `${num(c.cs)}`], ['Gold Crowns', `${num(c.gold)} of 50`], ['Meals', `${num(c.meals)}`], ['Weapons', wps(c).join(', ') || 'none'], ['Backpack', `${inv(c).join(', ') || 'empty'} (${packCount(c)} of ${PACK})`], ['Special Items', sps(c).join(', ') || 'none'], ['Kai Disciplines', disc(c).join(', ') + (c.wsW && hasD(c, 'Weaponskill') ? ` (Weaponskill: ${c.wsW})` : '')]].concat(bk.statusLines ? bk.statusLines(c) : []);
  const use = inv(c).map((x, i) => [x, i, useOf(c, x)]).filter(z => z[2]);
  return `<details class="gstat"><summary>Your Action Chart</summary><div class="gsum">${rows.map(([k, v]) => `<div class="crow"><span class="ck">${esc(k)}</span><span class="cv">${esc(v)}</span></div>`).join('')}</div>${use.length && !(c.g && c.g.over) && !F(c).noPot ? `<div class="acts">${use.map(([x, i, u]) => `<button data-a="lwuse" data-v="${i}"${u.fight === false && c.g.fight ? ' disabled' : ''}>${esc(u.label || 'Use the ' + x)}</button>`).join('')}</div>` : ''}${num(c.meals) > 0 && !(c.g && c.g.over) && bk.eatAny ? '' : ''}</details>`; }
const USE = {'Healing Potion':{label:'Drink the Healing Potion (+4 Endurance)', fight:false, ep:4}, 'Laumspur':{label:'Eat a Meal of Laumspur (+3 Endurance)', fight:false, ep:3}};
const useOf = (c, it) => { const bk = book(c) || {}, U = Object.assign({}, USE, bk.use || {}); for(const k in U) if(nk(k) === nk(it)) return U[k].if && !U[k].if(c) ? null : U[k]; return null; };

/* ---------- actions ---------- */
const Acts = {
  lwroll(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g) return; rollHero(c, bk); c.lwFor = key; c.lwFresh = false; },
  lwfresh(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g) return; c.lwFresh = true; c.lwRolled = false; c.lwCarry = null; },
  lwcarry(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g || !wonLW(c) || !bk.carry) return; prepCarry(c, bk, key); },
  lwdisc(c, v){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g || !KAI.includes(v)) return; const D = disc(c);
    if(c.lwCarry === key){ if(v === c.lwNew){ c.disc = D.filter(x => x !== v); if(v === 'Weaponskill') c.wsW = ''; c.lwNew = ''; return; }
      if(c.lwNew || D.includes(v)) return; D.push(v); c.disc = D; c.lwNew = v; }
    else { const need = num(bk.discCount || 5); if(D.includes(v)){ c.disc = D.filter(x => x !== v); if(v === 'Weaponskill') c.wsW = ''; return; } if(D.length >= need) return; D.push(v); c.disc = D; }
    if(v === 'Weaponskill' && !c.wsW){ const n = rn(); c.wsN = n; c.wsW = WSK[n]; rec('Weaponskill: random number', [], 10, n, WSK[n]); } },
  lwarm(c, v){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g || !bk.armoury) return; const i = num(v), A = bk.armoury; if(!A.items[i]) return; c.lwArm = c.lwArm || [];
    const j = c.lwArm.indexOf(i); if(j >= 0) c.lwArm.splice(j, 1); else if(c.lwArm.length < num(A.pick || 2)) c.lwArm.push(i); },
  lwarmdrop(c, v){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g || !bk.armoury || inList(wps(c), v) < 0) return; c.lwDrop = c.lwDrop || []; const j = c.lwDrop.indexOf(v); if(j >= 0) c.lwDrop.splice(j, 1); else c.lwDrop.push(v); },
  lwstart(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g) return;
    if(c.lwCarry === key){ if(!c.lwNew) return; } else { if(disc(c).length !== num(bk.discCount || 5)) return; }
    if(hasD(c, 'Weaponskill') && !c.wsW) return; if(!armOK(c, bk)) return; applyArmoury(c, bk); c.lwCarry = null; start(c, key); },
  lwgoto(c){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'goto') return; st.go = 1; run(c); },
  lwchoose(c, i){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'choose') return; const o = st.o[num(i)]; if(!o || (o[2] && !test(c, o[2]))) return; c.g.q.shift(); const s = clone(o[1] || []); c.g.q.unshift(...s); run(c); },
  lwrn(c){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'rn') return; const n = rn(); let v = n;
    if(st.zero10 && n === 0) v = 10;   /* the book says 0 counts as 10 */
    const bk = book(c); if(st.add){ v += typeof st.add === 'string' && bk.fn[st.add] ? num(bk.fn[st.add](c, st, H)) : num(st.add); }
    for(const [d, cond] of st.disc || []) if(test(c, cond)) v += d;
    rec(st.q || 'Random number', [], 10, v, st.addHint || ''); c.g.lastRn = {n, label:`${st.q || 'Random number'}: ${n}${v !== n ? ` (${v >= n ? '+' : ''}${v - n}) = ${v}` : ''}`};
    say(c, `Random number ${n}${v !== n ? `, counted as ${v}` : ''}.`); if(st.k) F(c)[st.k] = v;
    c.g.q.shift(); const row = (st.tbl || []).find(r => v >= r[0] && v <= r[1]); if(row){ const s = clone(row[2]); markWait(s); c.g.q.unshift(...s); } run(c); },
  lwfight(c){ fightRound(c); },
  lwalether(c){ const f = c.g && c.g.fight, st = fSt(c), A_ = ALE(c); if(!f || f.rnd || f.alether || (st && st.noPotion) || inList(inv(c), A_.item) < 0) return; dropFrom(c, inv(c), A_.item); f.alether = A_.cs; say(c, `You drink the ${A_.item}: +${A_.cs} Combat Skill for this fight.`); }, lwevade(c){ const st = fSt(c), f = c.g && c.g.fight; if(!st || !f || !st.evade || f.rnd < num(st.evade.after)) return; if(!f.rnd){ say(c, 'You evade before the fight begins.'); return endFight(c, st.evade.to); } fightRound(c, null, true); },
  lwwield(c, v){ const f = c.g && c.g.fight; if(!f || inList(fW(c), v) < 0) return; f.w = fW(c)[inList(fW(c), v)]; say(c, `You fight with the ${f.w}.`); },
  lweat(c, v){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'meal') return; c.g.q.shift();
    if(v === 'hunt' && hasD(c, 'Hunting') && !st.noHunt) say(c, 'Hunting: you find food and need not use a Meal.');
    else if(v === '1' && num(c.meals) > 0){ c.meals = num(c.meals) - 1; say(c, `You eat a Meal (${c.meals} left).`); }
    else if(v === 'laum' && inList(inv(c), 'Laumspur') >= 0){ dropFrom(c, inv(c), 'Laumspur'); chg(c, 'end', 3, {why:'a Meal of Laumspur'}); }
    else { if(hurt(c, 3, 'no food to eat')) return; }
    run(c); },
  lwdiscard(c, v){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'full') return; if(v === '$meal'){ if(num(c.meals) <= 0) return; c.meals = num(c.meals) - 1; say(c, `You discard a Meal (${c.meals} left).`); } else if(!dropFrom(c, inv(c), v)) return; c.g.q.shift(); run(c); },
  lwleave(c){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'full') return; c.g.q.shift(); say(c, `You leave the ${st.n}.`); const nx = c.g.q[0]; if(nx && nx.t === 'item') nx._i = num(nx._i) + 1; else if(nx && nx.t === 'mealAdd') nx.n = num(nx.n) - 1; run(c); },
  lwwdrop(c, v){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'weapon') return; if(!dropFrom(c, wps(c), v)) return; st._ok = 1; run(c); },
  lwwleave(c){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'weapon') return; c.g.q.shift(); say(c, `You leave the ${st.n}.`); run(c); },
  lwlose(c, v){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'lose') return; if(v === '$meal'){ if(num(c.meals) <= 0) return; c.meals = num(c.meals) - 1; say(c, 'A Meal is gone.'); } else if(!dropAny(c, v)) return; st.done = num(st.done) + 1; if(st.done >= num(st.n || 1) || !loseOpts(c, st).length){ c.g.q.shift(); } run(c); },
  lwloseskip(c){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'lose') return; c.g.q.shift(); run(c); },
  lwnum(c){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'num') return; const el = typeof document !== 'undefined' && document.getElementById('lwnum'); const raw = el ? el.value : c._num, v = num(raw); if(raw === '' || raw == null || v < num(st.min) || (st.max && v > st.max)) return; c.g.q.shift(); F(c)[st.k] = v; if(st.goto) return enter(c, String(v + num(st.add))); run(c); },
  lwuse(c, i){ const it = inv(c)[num(i)], u = it && useOf(c, it); if(!u || !c.g || c.g.over || (u.fight === false && c.g.fight) || F(c).noPot) return;   /* noPot: the book forbids potions just now */ inv(c).splice(num(i), 1); say(c, `You use the ${it}.`); if(u.ep) chg(c, 'end', u.ep, {why:it}); if(u.keep) inv(c).push(u.keep); if(u.fn) u.fn(c, H); },
  lwrule(c, v){ const [k, x] = String(v).split(':'); const R = (book(c) || {}).rulings || []; if(!R.some(r => r.k === k) || !['a','b'].includes(x)) return; F(c).rul = F(c).rul || {}; F(c).rul[k] = x; },
  lwnext(c){ const bk = book(c); if(!bk || !bk.next || !B()[bk.next]) return; const nb = B()[bk.next]; c.book = nb.title; c.g = null; c.path = []; c.lwFor = bk.next; c.lwRolled = true; c.lwFresh = false; c.lwCarry = null; },
  lwrewind(c, i){ if(!c.g || !c.g.over) return; snapBack(c, i); },
  lwagain(c){ c.lwRolled = false; c.g = null; c.done = {}; c.sf = {}; c.inv = []; c.disc = []; c.wsW = ''; c.lwCarry = null; c.lwFresh = true; },
  lwquit(c){ c.g = null; }
};
return {card, A:Acts, keyFor, start, enter, run, test, fightRound, stepView, CRT, crtCol, csNow, ratioNow,
  label:c => ({l:c.g ? c.g.sec : '', n:'', wm:false}),
  pageFor:(c, np) => 1};
};
