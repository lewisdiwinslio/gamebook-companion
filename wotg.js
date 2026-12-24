/* Guided play for The Way of the Tiger (Mark Smith and Jamie Thomson). You are Avenger, a ninja monk of Kwon.
   The rules: Endurance 20; Punch, Kick and Throw Modifiers; Fate Modifier (a Fate Roll is two dice plus it: 7-12 Fate
   smiles); Inner Force (spend a point before an attack: a hit does double damage); blocking (two dice under your Defense:
   no damage, but -2 on your next attack); Shuriken; the skills of the Way of the Tiger. Book files (books/wot1.js ...)
   hold the mechanics of each section; no text from the books is reproduced here. */
window.WOTG = function(api){
const {esc, rnd, num, rec} = api;
const B = () => window.BOOKS || {};
const book = c => c.g && B()[c.g.book];
const clone = o => JSON.parse(JSON.stringify(o));
const norm = s => String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const say = (c, t) => { c.g.log.unshift(t); c.g.log = c.g.log.slice(0, 80); };
const d6 = () => rnd(6), roll = n => Array.from({length:n}, d6), sum = a => a.reduce((x, y) => x + y, 0);
const SKILLS = ['Shurikenjitsu','Arrow Cutting','Acrobatics','Immunity to Poisons','Feigning Death','Escapology','Poison Needles','Picking Locks','Climbing'];
const SKILLNOTE = {'Picking Locks':'Picking Locks, Detecting and Disarming Traps'};
const SKILLHINT = {'Shurikenjitsu':'Throwing stars: five to begin with', 'Arrow Cutting':'Knock aside or catch arrows and spears', 'Acrobatics':'Leaps, flips and cartwheels', 'Immunity to Poisons':'Years of small doses: most poisons cannot kill you', 'Feigning Death':'Slow your heart until you seem dead', 'Escapology':'Slip out of bonds and through small spaces', 'Poison Needles':'Spit poisoned darts from your tongue', 'Picking Locks':'Open locks, find and disarm traps', 'Climbing':'Grappling hook and Cat\'s Claws'};
const TOOLS = ['Ninja Costume','Iron Sleeves','Breathing Tube','Garotte','Flash Powder','Flint and Tinder','Spiderfish','Blood of Nil'];
const KIND = {punch:['Punch','pm'], kick:['Kick','km'], throw:['Throw','tm'], shuriken:['Shuriken',null], other:['Attack',null]};
const IDLE = [[5,2],[3,6],[4,1],[6,3],[2,5],[1,4]];
const PIPS = {1:[[50,50]],2:[[29,29],[71,71]],3:[[28,28],[50,50],[72,72]],4:[[29,29],[71,29],[29,71],[71,71]],5:[[28,28],[72,28],[50,50],[28,72],[72,72]],6:[[30,26],[70,26],[30,50],[70,50],[30,74],[70,74]]};
const dieFace = v => `<svg class="die idle" viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="22" class="ds"/><rect x="4" y="4" width="92" height="84" rx="22" class="db"/>${PIPS[v].map(([x,y])=>`<circle cx="${x}" cy="${y-3}" r="8.5" class="pip"/>`).join('')}</svg>`;
function diceBtn(a, label, n, v, hint){ const k = Math.max(1, n||2), faces = []; for(let i=0;i<k;i++) faces.push(dieFace(IDLE[(label.length+i)%6][i%2]));
  return `<button class="dicebtn" data-a="${a}"${v!=null?` data-v="${esc(v)}"`:''} data-n="${k}"><span class="dtray">${faces.join('')}</span><span class="dlab">${esc(label)}</span><span class="dhint">${esc(hint || `Tap to roll ${k} ${k===1?'die':'dice'}`)}</span></button>`; }
/* damage specs like '1D', '2D+2', '1D-1' */
const parseD = s => { const m = String(s||'1D').replace(/\s/g,'').match(/^(\d+)D([+-]\d+)?$/i); return m ? {n:+m[1], a:+(m[2]||0)} : {n:1, a:0}; };
const dlabel = s => { const d = parseD(s); return `${d.n} ${d.n === 1 ? 'Die' : 'Dice'}${d.a ? (d.a > 0 ? ' + ' : ' − ') + Math.abs(d.a) : ''}`; };

/* ---------- the hero ---------- */
const F = c => (c.sf = c.sf || {});
const inv = c => (c.inv = c.inv || []);
const sk = c => (c.skills = c.skills || []);
const hasS = (c, s) => sk(c).some(x => norm(x) === norm(s));
const nk = s => norm(s).replace(/s$/, '');
const inList = (L, n) => L.findIndex(x => nk(x) === nk(n));
const has = (c, n) => inList(inv(c), n) >= 0;
const mapOf = (c, key) => { c.maps = c.maps || {}; return c.maps[key] = c.maps[key] || {n:{}, e:{}}; };
const here = c => { const bk = B()[c.g.book] || {}; return (bk.stay || []).includes(String(c.g.sec)) && c.g.prev ? String(c.g.prev) : c.g.sec; };
const mark = (c, txt) => { if(!c.g || !c.g.sec || c.g.sec === 'start') return; const M = mapOf(c, c.g.book), s = here(c), n = M.n[s] = M.n[s] || {v:0, notes:[]}; if(!n.notes.includes(txt)){ n.notes.push(txt); n.notes = n.notes.slice(-5); } };
function markK(c, k){ if(!c.g || !c.g.sec || c.g.sec === 'start') return; const M = mapOf(c, c.g.book), s = here(c), n = M.n[s] = M.n[s] || {v:0, notes:[]}; n.k = n.k || {}; n.k[k] = 1; }
const STAT = {end:'Endurance', pm:'Punch Modifier', km:'Kick Modifier', tm:'Throw Modifier', fate:'Fate Modifier', ifc:'Inner Force', shur:'Shuriken'};
function chg(c, a, n, o){ o = o || {}; const b = num(c[a]); let v = b + n;
  if(a === 'end' && n > 0 && !o.over) v = Math.min(v, Math.max(b, num(c.endI)));
  if(a === 'ifc' && n > 0 && o.cap) v = Math.min(v, Math.max(b, num(c.ifcI) || 5));
  if(o.init && a === 'end'){ c.endI = num(c.endI) + n; }
  c[a] = a === 'fate' || a === 'pm' || a === 'km' || a === 'tm' ? v : Math.max(0, v);
  if(a === 'shur' && c.shur <= 0){ const i = inList(inv(c), 'Enchanted Shuriken'); if(i >= 0) inv(c).splice(i, 1); }
  if(c[a] !== b) say(c, `${STAT[a] || a} ${b} → ${c[a]}${o.why ? ' · ' + String(o.why).replace(/[.!]+$/, '') : ''}.`); else if(n > 0 && a === 'end') say(c, `Endurance is already at its full ${b}.`); }
const dead = c => num(c.end) <= 0;
/* what a ninja carries from one book into the next: skills learnt and the rulings chosen */
const CARRYF = ['kwonsFlail', 'litany', 'killedTorturer', 'paladin', 'eris', 'rul'];
const canCarry = (c, key) => { const bk = B()[key] || {}, p = bk.prev; return !!(p && c.carry && c.carry.from === p && (c.done || {})[p] === 'win'); };
const rul = (c, k) => ((F(c).rul || {})[k]) || 'a';
const foes = c => (c.g.foes = c.g.foes || {});
const foe = (c, id) => foes(c)[id];

/* conditions: skill:Acrobatics, has:Garotte, f:flag, !x, a|b, [and], end<6, gold>=5, shur>=1, ifc>=1, cnt:id>=4, foe:id<=0 */
function test(c, t){
  if(Array.isArray(t)) return t.every(x => test(c, x));
  if(typeof t === 'function') return !!t(c);
  t = String(t); if(t[0] === '!') return !test(c, t.slice(1));
  if(t.includes('|')) return t.split('|').some(x => test(c, x));
  let m;
  if((m = t.match(/^skill:(.+)$/))) return hasS(c, m[1]);
  if((m = t.match(/^has:(.+)$/))) return has(c, m[1]);
  if((m = t.match(/^f:(.+)$/))) return !!F(c)[m[1]];
  if((m = t.match(/^(gold|end|endI|shur|ifc|fate|pm|km|tm|n:\w+|cnt:[\w-]+|foe:[\w-]+)(>=|<=|>|<|=)(-?\d+)$/))){
    const k = m[1]; const v = k.startsWith('n:') ? num(F(c)[k.slice(2)]) : k.startsWith('cnt:') ? num((c.g.cnt || {})[k.slice(4)]) : k.startsWith('foe:') ? num((foe(c, k.slice(4)) || {end:0}).end) : num(c[k]);
    const n = +m[3]; return m[2]==='>=' ? v>=n : m[2]==='<=' ? v<=n : m[2]==='>' ? v>n : m[2]==='<' ? v<n : v===n; }
  if((m = t.match(/^seen:(.+)$/))) return !!(((c.maps||{})[c.g.book]||{n:{}}).n[m[1]]);
  if((m = t.match(/^rul:(\w+)=(\w)$/))) return rul(c, m[1]) === m[2];
  const bk = book(c) || {}; if(bk.test){ const r = bk.test(c, t); if(r !== undefined) return !!r; }
  return false;
}

/* ---------- sections ---------- */
function keyFor(c){ const b = B(), n = norm(c.book); if(!n) return null; for(const k in b){ if(b[k].sys !== 'wot') continue; const t = norm(b[k].title); if(t && (n === t || n.includes(t) || t.includes(n))) return k; } return null; }
function start(c, key){
  const bk = B()[key];
  c.g = {book:key, sec:null, q:[], log:[], over:null, foes:{}, cnt:{}, end0:num(c.end)};
  c.path = c.path || []; F(c);
  if(bk.begin) bk.begin(c);
  enter(c, bk.start);
}
function markWait(a){ if(!Array.isArray(a)) return; for(const x of a){ if(!x || typeof x !== 'object') continue;
  if(x.t === 'goto'){ if(/^\d+$/.test(String(x.to))) x.w = 1; continue; }
  if(x.t === 'choose'){ for(const o of x.o || []) if(Array.isArray(o[1])) markWait(o[1].filter(y => y && y.t !== 'goto')); continue; }
  for(const k of ['y','n','win','miss','hit','then','dead','ok','fail']) if(Array.isArray(x[k])) markWait(x[k]);
  if(Array.isArray(x.tbl)) for(const r of x.tbl) markWait(r[2]); } }
function enter(c, id){
  const bk = book(c), sec = bk.S[id];
  if(typeof globalThis.__enterHook === 'function') globalThis.__enterHook(id);
  if(!sec){ say(c, `Section ${id} is missing from the guide. Tell Claude about it.`); c.g.q = []; return; }
  const from = c.g.sec;
  if(id !== 'start' && num(c.end) > 0) snapTake(c, id);
  c.g.prev = (bk.stay || []).includes(String(from)) ? c.g.prev : from; c.g.sec = id; c.g.atk = null; c.g.fa = null;
  if(!JSON.stringify(sec.s || []).match(/"t":"(atk|fa)"/)){ c.g.bonus = 0; c.g.blockPen = 0; c.g.thrown = 0; }
  if(id !== 'start'){ c.path.push(id); c.path = c.path.slice(-400); }
  { const M = mapOf(c, c.g.book); if(!M.n[id]){ M.k = num(M.k) + 1; M.n[id] = {v:0, notes:[], o:M.k}; } M.n[id].v++;
    if(from && from !== id){ const k = from + '>' + id; M.e[k] = (M.e[k]||0) + 1; } }
  let steps = clone(sec.s || []); markWait(steps);
  say(c, id === 'start' ? (bk.startLine || `You begin ${bk.title}.`) : `Turn to ${id}.`);
  c.g.q = steps; run(c);
}
function finish(c, kind, why){
  const bk = book(c); c.g.over = kind; c.g.q = []; c.g.atk = null; c.g.fa = null;
  c.done = c.done || {}; c.done[c.g.book] = kind;
  const L = api.lib(), lid = bk.id; L[lid] = L[lid] || {}; L[lid].own = true; L[lid].st = kind === 'win' ? 'done' : 'dead';
  if(kind === 'win'){ mark(c, 'end of the book'); say(c, why || `You have come through ${bk.title}.`);
    const f = F(c), keep = {}; for(const k of CARRYF.concat(bk.carryFlags || [])) if(f[k] !== undefined) keep[k] = clone(f[k]);
    c.carry = {from:c.g.book, endI:num(c.endI), ifc:num(c.ifc), ifcI:num(c.ifcI) || 5, fate:num(c.fate), pm:num(c.pm), km:num(c.km), tm:num(c.tm), shur:num(c.shur), gold:num(c.gold), skills:clone(sk(c)), inv:clone(inv(c)), sf:keep}; }
  else if(kind === 'fail'){ mark(c, 'mission failed'); say(c, why || 'Your mission has failed.'); }
  else { mark(c, 'died here'); markK(c, 'dead'); say(c, why || 'Your adventure ends here.'); }
}
function hurt(c, n, why){ chg(c, 'end', -n, {why}); if(dead(c)){ finish(c, 'dead', 'Your Endurance is gone. Your adventure ends here.'); return true; } return false; }
const WAITS = ['choose','roll','fate','atk','fa','num','lose','pick','ally'];
function run(c){
  let guard = 0;
  while(c.g && !c.g.over && c.g.q.length && guard++ < 400){
    const st = c.g.q[0], bk = book(c);
    switch(st.t){
      case 'note': c.g.q.shift(); say(c, st.x); break;
      case 'goto': if(st.w && !st.go) return; c.g.q.shift(); return enter(c, String(st.to));
      case 'end': c.g.q.shift(); return finish(c, st.k || 'dead', st.x);
      case 'ep': c.g.q.shift(); if(st.n < 0){ if(hurt(c, -st.n, st.why)) return; } else chg(c, 'end', st.n, {why:st.why, over:st.over, init:st.init}); break;
      case 'stat': c.g.q.shift(); if(st.k === 'end' && st.n < 0){ if(hurt(c, -st.n, st.why)) return; } else chg(c, st.k, st.n, {why:st.why, cap:st.cap}); break;
      case 'gold': { c.g.q.shift(); const b = num(c.gold), v = Math.max(0, b + st.n); c.gold = v; say(c, st.n >= 0 ? `+${st.n} Gold${st.why ? ' · ' + st.why : ''} (${v}).` : `You give up ${b - v} Gold (${v} left).`); break; }
      case 'item': c.g.q.shift(); for(const n of [].concat(st.n)){ if(st.one && has(c, n)){ say(c, `You already have the ${n}.`); continue; } inv(c).push(n); say(c, `You take: ${n}.`); mark(c, n); markK(c, 'find'); } break;
      case 'drop': c.g.q.shift(); for(const n of [].concat(st.n)){ const i = inList(inv(c), n); if(i >= 0){ inv(c).splice(i, 1); say(c, `${n} is gone.`); } } break;
      case 'skill': c.g.q.shift(); if(!hasS(c, st.n)){ sk(c).push(st.n); say(c, `You gain the skill of ${st.n}.`); } break;
      case 'unskill': c.g.q.shift(); { const i_ = sk(c).findIndex(x => norm(x) === norm(st.n)); if(i_ >= 0){ sk(c).splice(i_, 1); say(c, `You have lost the skill of ${st.n}.`); } } break;
      case 'flag': c.g.q.shift(); F(c)[st.k] = st.v === undefined ? true : st.v; break;
      case 'unflag': c.g.q.shift(); delete F(c)[st.k]; break;
      case 'count': c.g.q.shift(); F(c)[st.k] = num(F(c)[st.k]) + (st.n == null ? 1 : st.n); break;
      case 'bonus': c.g.q.shift(); c.g.bonus = num(c.g.bonus) + num(st.n); if(st.why) say(c, `+${st.n} on your next attack · ${st.why}.`); break;
      case 'foeSet': { c.g.q.shift(); const x = foes(c)[st.id] = foes(c)[st.id] || {n:st.n || st.id, end:num(st.end), end0:num(st.end)}; if(st.end != null && st.reset){ x.end = x.end0 = num(st.end); } if(st.hurt){ x.end = Math.max(0, x.end - num(st.hurt)); say(c, `${x.n} −${st.hurt} Endurance (${x.end}).`); } break; }
      case 'if': c.g.q.shift(); c.g.q.unshift(...(test(c, st.c) ? clone(st.y || []) : clone(st.n || []))); break;
      case 'fn': { c.g.q.shift(); const r = bk.fn[st.f](c, st, H); if(r === 'stop') return; if(Array.isArray(r)){ markWait(r); c.g.q.unshift(...r); } if(c.g.over) return; break; }
      case 'choose': { const ok = st.o.filter(o => !o[2] || test(c, o[2]));
        if(!ok.length){ c.g.q.shift(); if(st.none) c.g.q.unshift(...st.none); else say(c, 'None of these choices fits what you have: there is no way on from here.'); break; }
        if(st.auto && ok.length === 1){ c.g.q.shift(); c.g.q.unshift(...clone(ok[0][1])); break; }
        return; }
      case 'lose': if(!loseOpts(c, st).length){ c.g.q.shift(); say(c, 'You have nothing there to lose.'); break; } return;
      case 'atk': if(st.cond && !test(c, st.cond)){ c.g.q.shift(); break; }
        if(st.foes) for(const y of st.foes) if(!foes(c)[y.id]) foes(c)[y.id] = {n:y.n, end:num(y.end), end0:num(y.end)};
        if(st.id && st.id !== '$tgt' && !foes(c)[st.id]) foes(c)[st.id] = {n:st.n, end:num(st.end), end0:num(st.end)};
        if(st.win && grpDown(c, st)){ c.g.q.shift(); c.g.q.unshift(...clone(st.win)); break; }
        if(!c.g.atk) c.g.atk = {ph:'roll'}; return;
      case 'fa': if(st.ids && !st.exp){ c.g.q.shift(); const al = st.ids.filter(id => foe(c, id) && foe(c, id).end > 0); c.g.blockUsed = 0;
          const ex = al.map(id => ({t:'fa', exp:1, id, n:foe(c, id).n, def:(st.defs || {})[id] != null ? st.defs[id] : typeof st.def === 'object' ? st.def[al.length] : st.def, fix:st.fix, hit:st.hitEach, dmg:(st.dmgs || {})[id] || st.dmg, blockOne:st.blockOne, noBlock:st.noBlock, dead:st.dead, deathX:st.deathX, note:st.note}));
          c.g.q.unshift(...ex, ...clone(st.then || [])); break; }
        if(!c.g.fa) c.g.fa = {ph:st.sure ? 'dmg' : 'roll'}; return;
      default: if(WAITS.includes(st.t)) return; c.g.q.shift();
    }
  }
}
const H = {say:(...a) => say(...a), test:(...a) => test(...a), chg:(...a) => chg(...a), hurt:(...a) => hurt(...a), has:(...a) => has(...a), hasS:(...a) => hasS(...a), F:(...a) => F(...a), finish:(...a) => finish(...a), rec, foe:(...a) => foe(...a), foes:(...a) => foes(...a), inv:(...a) => inv(...a)};
function loseOpts(c, st){ const w = st.what || 'item'; let o = inv(c).slice(); if(st.only) o = o.filter(x => st.only.some(y => nk(y) === nk(x))); if(st.keep) o = o.filter(x => !st.keep.some(y => nk(y) === nk(x))); return [...new Set(o)]; }

/* ---------- combat: your attack ---------- */
/* the foe you strike: a pick among st.foes, the last one struck ('$tgt'), or st.id */
function tgtOf(c, st){ const A = c.g.atk || {};
  if(st.foes){ const al = st.foes.filter(y => foe(c, y.id) && foe(c, y.id).end > 0); const y = al.find(y => y.id === A.tgt) || al[0] || st.foes[0]; return {id:y.id, x:foe(c, y.id), def:y.def}; }
  const id = st.id === '$tgt' ? c.g.tgt : st.id; return {id, x:foe(c, id) || {n:st.n || 'your foe', end:0, end0:1}, def:st.def}; }
const grpIds = (c, st) => st.foes ? st.foes.map(y => y.id) : st.grp || [st.id === '$tgt' ? c.g.tgt : st.id];
const grpDown = (c, st) => grpIds(c, st).every(id => !foe(c, id) || foe(c, id).end <= num(st.winAt)) && grpIds(c, st).some(id => foe(c, id));
function atkMod(c, st){ const k = KIND[st.kind] || KIND.other, P = [];
  if(k[1] && num(c[k[1]])) P.push([`${k[0]} Modifier`, num(c[k[1]])]);
  if(st.add) P.push([st.addWhy || 'This attack', num(st.add)]);
  if(num(c.g.bonus)) P.push(['Your last move', num(c.g.bonus)]);
  if(c.g.blockPen && st.kind !== 'shuriken') P.push(['You blocked last time', -2]);
  if(st.kind === 'shuriken' && (c.g.atk || {}).ench && has(c, 'Enchanted Shuriken')) P.push(['Enchanted Shuriken', 1]);
  const bk = book(c) || {}; if(bk.atkAdj) for(const e of bk.atkAdj(c, st) || []) P.push(e);
  return P; }
function atkView(c, st){
  const A = c.g.atk, T = tgtOf(c, st), x = T.x, def = T.def, k = KIND[st.kind] || KIND.other, P = atkMod(c, st), m = P.reduce((a, p) => a + p[1], 0);
  const D = st.dmg || (st.kind === 'kick' ? '1D+2' : st.kind === 'throw' ? null : '1D');
  const one = !st.foes && !st.grp, fr = (y, d) => `<div class="bfoe${y.end <= 0 ? ' out' : ''}"><span class="bn">${one ? 'Endurance' : esc(y.n)} <small>Defense ${d}</small></span>${barH(Math.max(0, y.end), y.end0)}<span class="bv">${Math.max(0, y.end)}<small>/${y.end0}</small></span></div>`;
  const rowsF = st.foes ? st.foes.map(y => fr(foe(c, y.id), y.def)).join('') : st.grp ? st.grp.filter(id => foe(c, id)).map(id => fr(foe(c, id), id === T.id ? def : '·')).join('') : fr(x, def);
  const pickT = st.foes && A.ph === 'roll' && st.foes.filter(y => foe(c, y.id).end > 0).length > 1 ? `<div class="acts"><span class="hint" style="margin:0">Attack:</span>${st.foes.filter(y => foe(c, y.id).end > 0).map(y => `<button class="chip${y.id === T.id ? ' on' : ''}" data-a="wtgt" data-v="${esc(y.id)}" aria-pressed="${y.id === T.id}">${esc(foe(c, y.id).n)}</button>`).join('')}</div>` : '';
  const bar = `<div class="bcard"><div class="bside"><div class="bhead">${st.foes || st.grp ? 'Your foes' : esc(x.n)}</div>${rowsF}</div><div class="bvs">vs</div><div class="bside"><div class="bhead">${esc(c.name || 'Avenger')}</div><div class="bfoe"><span class="bn">Endurance <small>Inner Force ${num(c.ifc)}${c.g.blockPen ? ' · −2 after your block' : ''}</small></span>${barH(num(c.end), num(c.endI) || 20, 'you')}<span class="bv">${num(c.end)}<small>/${num(c.endI)}</small></span></div></div></div>`;
  const cnt = num((c.g.cnt || {})[T.id]);
  const head = `<div class="gfight"><p class="gfoe"><b>${esc(st.label || `Your ${k[0].toLowerCase()}`)}</b>${cnt ? ` · attack ${cnt + (A.ph === 'roll' ? 1 : 0)} on ${esc(x.n)}` : ''}</p>${bar}${st.note ? `<p class="hint">${esc(st.note)}</p>` : ''}${pickT}`;
  if(A.ph === 'roll'){
    const canIF = !st.noIF && !F(c).noIF && num(c.ifc) > 0 && D;
    return `${head}<p class="hint">Two dice${m ? ` ${m > 0 ? '+' : '−'} ${Math.abs(m)} (${P.map(p => `${p[0]} ${p[1] > 0 ? '+' : ''}${p[1]}`).join(', ')})` : ''}: more than ${def} hits.${D ? ` A hit does ${dlabel(D)}${c.g.thrown ? ' + 2 (he is thrown)' : ''} damage.` : ' A throw does no damage, but sets up your next attack.'}</p>
      ${st.kind === 'shuriken' && has(c, 'Enchanted Shuriken') ? `<div class="acts"><button class="chip${A.ench ? ' on' : ''}" data-a="wench" aria-pressed="${!!A.ench}">Throw the Enchanted Shuriken (+1 to the dice)</button></div>` : ''}
      ${canIF ? `<div class="acts"><button class="chip${A.useIF ? ' on' : ''}" data-a="wif" aria-pressed="${!!A.useIF}">Use Inner Force (${num(c.ifc)} left): a hit does double damage</button></div>` : ''}
      ${diceBtn('watk', `Roll your ${k[0].toLowerCase()}`, 2, null, `Two dice${m ? (m > 0 ? ' +' : ' −') + Math.abs(m) : ''}; more than ${def} hits`)}</div>`; }
  if(A.ph === 'dmg') return `${head}<p class="hint">A hit! Roll the damage: ${dlabel(D)}${A.thr ? ' + 2 (he was thrown)' : ''}${A.useIF ? ', the dice doubled by Inner Force' : ''}.</p>${diceBtn('wdmg', 'Roll the damage', parseD(D).n)}</div>`;
  return head + '</div>';
}
const barH = (v, mx, cls) => { const p = mx > 0 ? Math.max(0, Math.min(100, Math.round(100 * v / mx))) : 0; return `<span class="bbar ${cls||''}${p<=25?' low':''}"><i style="width:${p}%"></i></span>`; };
function atkRoll(c){ const st = c.g.q[0], A = c.g.atk; if(!st || st.t !== 'atk' || !A || A.ph !== 'roll') return;
  const T = tgtOf(c, st), x = T.x, P = atkMod(c, st), m = P.reduce((a, p) => a + p[1], 0), d = roll(2), tot = sum(d) + m, k = KIND[st.kind] || KIND.other;
  c.g.cnt = c.g.cnt || {}; c.g.cnt[T.id] = num(c.g.cnt[T.id]) + 1; c.g.tgt = T.id; A.id = T.id;
  if(A.useIF){ c.ifc = Math.max(0, num(c.ifc) - 1); }
  rec(`Your ${k[0].toLowerCase()}`, d, 6, m, `more than ${T.def} hits`);
  if(st.kind === 'shuriken' && !st.noShur && (st.lose || rul(c, 'rShur') === 'b')){ c.shur = Math.max(0, num(c.shur) - 1); if(A.ench){ const i = inList(inv(c), 'Enchanted Shuriken'); if(i >= 0) inv(c).splice(i, 1); } }
  { const bk = book(c) || {}; if(bk.afterAtk) bk.afterAtk(c, st); }
  c.g.bonus = 0; c.g.blockPen = 0; const thr = c.g.thrown; c.g.thrown = 0;
  const hit = tot > num(T.def);
  say(c, `Your ${k[0].toLowerCase()} on ${x.n}: ${d.join(' + ')}${m ? ` ${m > 0 ? '+' : '−'} ${Math.abs(m)}` : ''} = ${tot} against Defense ${T.def}: ${hit ? 'a hit' : 'a miss'}${A.useIF ? ` (Inner Force: ${num(c.ifc)} left)` : ''}${st.kind === 'shuriken' && !st.noShur && (st.lose || rul(c, 'rShur') === 'b') ? ` (that Shuriken is lost: ${num(c.shur)} left)` : ''}.`);
  if(!hit){ c.g.atk = null; c.g.q.shift(); cont(c, st, clone(st.miss || st.then || []), T.id); return run(c); }
  if(st.kind === 'throw' || st.noDmg){ c.g.atk = null; c.g.q.shift(); if(st.kind === 'throw') c.g.thrown = 1; cont(c, st, clone(st.hit || st.then || []), T.id); return run(c); }
  A.ph = 'dmg'; A.thr = thr; }
function dmgRoll(c){ const st = c.g.q[0], A = c.g.atk; if(!st || st.t !== 'atk' || !A || A.ph !== 'dmg') return;
  const x = foe(c, A.id), D = parseD(st.dmg || (st.kind === 'kick' ? '1D+2' : '1D')), d = roll(D.n), ifb = A.useIF;
  let v = rul(c, 'rIF') === 'b' && ifb ? (sum(d) + D.a + (A.thr ? 2 : 0)) * 2 : sum(d) * (ifb ? 2 : 1) + D.a + (A.thr ? 2 : 0);
  if(st.dmgMul) v *= num(st.dmgMul);
  if(st.yubi && hasS(c, 'Yubi-Jutsu') && !ifb){ v = num(st.yubi); say(c, `Yubi-Jutsu: your nerve strike does ${v}.`); }
  { const bk = book(c) || {}; if(bk.dmgMul){ const m = bk.dmgMul(c, st, A); if(m !== 1){ v = Math.floor(v * m); } } }
  rec('Damage', d, 6, v - sum(d), ifb ? 'Inner Force doubles it' : '');
  x.end = Math.max(0, x.end - v); say(c, `Damage ${v}: ${x.n} ${x.end > 0 ? `has ${x.end} Endurance left` : 'is beaten'}.`);
  c.g.atk = null; c.g.q.shift(); if(x.end <= num(st.winAt) && grpDown(c, st) && st.win){ markK(c, 'fight'); c.g.bonus = 0; c.g.blockPen = 0; c.g.thrown = 0; c.g.q.unshift(...clone(st.win)); }
  else if(x.end <= 0 && st.kill) c.g.q.unshift(...clone(st.kill)); else cont(c, st, clone(st.hit || st.then || []), A.id); run(c); }

/* an ally who strikes too whenever you attack (the book's ally() says who, against which foe) */
function cont(c, st, steps, id){ const bk = book(c) || {}, al = bk.ally && bk.ally(c, st, id), x = foe(c, id);
  if(al && x && x.end > 0){ c.g.q.unshift({t:'ally', id, n:al.n, def:al.def, dmg:al.dmg, win:clone(st.win || []), then:steps}); } else c.g.q.unshift(...steps); }
function allyView(c, st){ const x = foe(c, st.id), A = c.g.al || {ph:'roll'};
  return `<div class="gfight"><p class="gfoe"><b>${esc(st.n)} attacks ${esc(x.n)}</b></p><p class="hint">${esc(x.n)} has ${Math.max(0, x.end)} Endurance; his Defense against ${esc(st.n)} is ${st.def}. A hit does ${dlabel(st.dmg)}.</p>${A.ph === 'roll' ? diceBtn('wally', `Roll ${st.n}'s attack`, 2, null, `More than ${st.def} hits`) : diceBtn('wallyd', 'Roll the damage', parseD(st.dmg).n)}</div>`; }
function allyRoll(c){ const st = c.g.q[0]; if(!st || st.t !== 'ally') return; const A = c.g.al = c.g.al || {ph:'roll'}, x = foe(c, st.id);
  if(A.ph === 'roll'){ const d = roll(2), t = sum(d); rec(`${st.n} attacks`, d, 6, 0, `more than ${st.def} hits`); if(t > num(st.def)){ say(c, `${st.n}: ${t} against Defense ${st.def}: a hit.`); A.ph = 'dmg'; return; }
    say(c, `${st.n}: ${t} against Defense ${st.def}: a miss.`); c.g.al = null; c.g.q.shift(); c.g.q.unshift(...st.then); return run(c); }
  const D = parseD(st.dmg), d = roll(D.n), v = Math.max(0, sum(d) + D.a); rec(`${st.n}'s damage`, d, 6, D.a, ''); x.end = Math.max(0, x.end - v);
  say(c, `${st.n} does ${v} damage: ${x.n} ${x.end > 0 ? `has ${x.end} Endurance left` : 'is beaten'}.`); c.g.al = null; c.g.q.shift();
  if(x.end <= 0 && st.win.length){ markK(c, 'fight'); c.g.bonus = 0; c.g.blockPen = 0; c.g.thrown = 0; c.g.q.unshift(...st.win); } else c.g.q.unshift(...st.then); run(c); }

/* ---------- combat: his attack on you ---------- */
function faView(c, st){ const A = c.g.fa, x = st.id ? foe(c, st.id) : null, nm = st.n || (x && x.n) || 'Your foe';
  const head = `<div class="gfight"><p class="gfoe"><b>${esc(nm)} attacks</b></p><p class="hint">${esc(st.note || '')}${st.sure ? ` It hits you, for ${dlabel(st.dmg)}.` : ` Your Defense is ${st.def}: two dice more than that and you are hit, for ${st.fix != null ? st.fix + ' Endurance' : dlabel(st.dmg)}.`}</p>`;
  if(A.ph === 'roll') return `${head}${diceBtn('wfa', `Roll for ${nm}'s attack`, 2, null, `${st.atkAdd ? `Two dice ${st.atkAdd > 0 ? '+' : '−'} ${Math.abs(st.atkAdd)}: more` : 'More'} than ${st.def} and you are hit`)}</div>`;
  if(A.ph === 'dmg') return `${head}<p class="hint">You are hit. Roll the damage.</p>${diceBtn('wfad', 'Roll the damage', parseD(st.dmg).n)}</div>`;
  if(A.ph === 'block') return `${head}<p class="hint">The blow would cost you ${A.v} Endurance. ${st.noBlock ? 'This one cannot be blocked.' : st.blockOne && c.g.blockUsed ? 'You have already blocked one of these attacks.' : `You may try to block it: two dice under ${st.def} and you take nothing. Either way your next attack is 2 worse.`}</p><div class="gopts"><button data-a="wtake"><span>Take the blow (−${A.v} Endurance)</span></button></div>${st.noBlock || (st.blockOne && c.g.blockUsed) ? '' : diceBtn('wblock', 'Try to block', 2, null, `Less than ${st.def} blocks it`)}</div>`;
  return head + '</div>'; }
function faRoll(c){ const st = c.g.q[0], A = c.g.fa; if(!st || st.t !== 'fa' || !A || A.ph !== 'roll') return; const d = roll(2), t = sum(d) + num(st.atkAdd), nm = st.n || 'Your foe';
  rec(`${nm} attacks`, d, 6, num(st.atkAdd), `more than ${st.def} hits you`);
  if(t > num(st.def)){ say(c, `${nm} attacks: ${t} against your Defense ${st.def}: you are hit.`);
    if(st.throwOnly && rul(c, 'rThrow') !== 'b'){ say(c, 'His throw does no damage of itself.'); c.g.fa = null; c.g.q.shift(); c.g.q.unshift(...clone(st.hit || st.then || [])); return run(c); }
    if(st.fix != null){ A.v = num(st.fix); say(c, `The blow would do ${A.v} damage.`); if(st.noBlock) return faTake(c); A.ph = 'block'; return; }
    A.ph = 'dmg'; return; }
  say(c, `${nm} attacks: ${t} against your Defense ${st.def}: a miss.`); c.g.fa = null; c.g.q.shift(); c.g.q.unshift(...clone(st.miss || st.then || [])); run(c); }
function faDmg(c){ const st = c.g.q[0], A = c.g.fa; if(!st || st.t !== 'fa' || !A || A.ph !== 'dmg') return; const D = parseD(st.dmg), d = roll(D.n), v = Math.max(0, sum(d) + D.a);
  rec('His damage', d, 6, D.a, ''); A.v = v;
  { const b_ = book(c), L_ = (b_ && b_.faLess ? b_.faLess(c, st) : []) || []; let cut = 0; for(const [lb, n] of L_){ if(A.v > 0){ const k = Math.min(A.v, num(n)); A.v -= k; cut += k; say(c, `${lb}: ${k} less.`); } } }
  say(c, `The blow would do ${A.v} damage.`); if(st.noBlock) return faTake(c); A.ph = 'block'; }
function faTake(c, blocked){ const st = c.g.q[0], A = c.g.fa; if(!st || st.t !== 'fa' || !A) return;
  if(!blocked){ c.end = Math.max(0, num(c.end) - A.v); say(c, `You lose ${A.v} Endurance (${c.end}).`); }
  c.g.fa = null; c.g.q.shift();
  if(dead(c)){ if(st.dead){ c.g.q.unshift(...clone(st.dead)); return run(c); } return finish(c, 'dead', st.deathX || 'The blow kills you. Your adventure ends here.'); }
  c.g.q.unshift(...clone(st.hit || st.then || [])); run(c); }
function faBlock(c){ const st = c.g.q[0], A = c.g.fa; if(!st || st.t !== 'fa' || !A || A.ph !== 'block' || st.noBlock || (st.blockOne && c.g.blockUsed)) return; if(st.blockOne) c.g.blockUsed = 1; const d = roll(2), t = sum(d), ok = t < num(st.def);
  rec('Your block', d, 6, 0, `less than ${st.def} blocks`); c.g.blockPen = 1;
  say(c, `You try to block: ${t} against ${st.def}: ${ok ? 'blocked, no damage' : 'not blocked'}. Your next attack is 2 worse.`);
  faTake(c, ok); }

/* ---------- views ---------- */
const L = (t, sub) => `<p class="gq">${t}</p>${sub ? `<p class="hint" style="margin-top:4px">${sub}</p>` : ''}`;
function seenNote(c, steps){ const to = (steps || []).find(x => x && x.t === 'goto'); if(!to) return ''; const M = ((c.maps || {})[c.g.book] || {n:{}}).n[String(to.to)]; return M ? `<small class="gknow">You have been here before</small>` : ''; }
function stepView(c){
  const g = c.g, st = g.q[0];
  if(g.over){ const bk = book(c), nx = g.over === 'win' && bk.next && B()[bk.next];
    return `<p class="gover ${g.over === 'win' ? 'won' : ''}">${esc(g.log[0] || '')}</p>${g.over !== 'win' ? recap(c) : ''}<div class="acts">${nx ? `<button class="go big" data-a="wnext">Go on to ${esc(nx.title)}</button>` : ''}${g.over !== 'win' ? '<button class="go big" data-a="wagain">Start again</button>' : ''}<button data-a="wquit">Leave the guide</button></div>`; }
  if(!st) return '<p class="hint">Nothing to do here.</p>';
  switch(st.t){
    case 'choose': { const ok = st.o.map((o, i) => [o, i]).filter(([o]) => !o[2] || test(c, o[2]));
      return `${L(esc(st.q || 'What do you do?'), st.sub ? esc(st.sub) : '')}<div class="gopts">${ok.map(([o, i]) => `<button data-a="wchoose" data-v="${i}"><span>${esc(o[0])}${seenNote(c, o[1])}</span>${o[3] ? `<b>${esc(o[3])}</b>` : ''}</button>`).join('')}</div>`; }
    case 'goto': return `<div class="gopts"><button data-a="wgoto"><span>Turn to ${esc(String(st.to))}</span></button></div>`;
    case 'roll': { const m = rollMod(c, st); return `${L(esc(st.q || 'Roll the dice'), st.hint ? esc(st.hint) : '')}${st.shur && has(c, 'Enchanted Shuriken') ? `<div class="acts"><button class="chip${g.ench ? ' on' : ''}" data-a="wench" aria-pressed="${!!g.ench}">Throw the Enchanted Shuriken (+1 to the dice)</button></div>` : ''}${diceBtn('wroll', st.btn || `Roll ${st.n || 2} ${st.n === 1 ? 'die' : 'dice'}`, st.n || 2, null, m.t ? `${m.t} ${m.v > 0 ? '+' : '−'}${Math.abs(m.v)}` : '')}`; }
    case 'fate': { const f = st.setFate != null ? num(st.setFate) : num(c.fate), b_ = book(c), fx = b_ && b_.fateNote ? b_.fateNote(c) : ''; return `${L(esc(st.q || 'Make a Fate Roll'), `Two dice${f ? ` ${f > 0 ? '+' : '−'} ${Math.abs(f)} (your Fate Modifier)` : ''}${st.add ? ` ${st.add > 0 ? '+' : '−'} ${Math.abs(st.add)} (${esc(st.addWhy || 'this roll')})` : ''}: 7 or more and Fate smiles on you.${fx ? ' ' + fx : ''}`)}${diceBtn('wfate', 'Make a Fate Roll', 2)}`; }
    case 'atk': return atkView(c, st);
    case 'fa': return faView(c, st);
    case 'ally': return allyView(c, st);
    case 'num': return `${L(esc(st.q), st.hint ? esc(st.hint) : '')}<div class="acts"><input type="number" inputmode="numeric" id="wnum" min="${st.min||0}" max="${st.max||999}" style="max-width:9em"><button class="go big" data-a="wnum">${esc(st.btn || 'OK')}</button></div>`;
    case 'lose': { const o = loseOpts(c, st), left = num(st.n || 1) - num(st.done);
      return `${L(esc(st.q || 'Choose what you lose'), `${left} more.`)}<div class="gopts">${o.map(x => `<button data-a="wlose" data-v="${esc(x)}"><span>${esc(x)}</span></button>`).join('')}</div>`; }
    case 'pick': { const o = (st.from === 'skills' ? SKILLS.filter(s => !hasS(c, s) && !(st.not || []).includes(s)) : st.o || []);
      return `${L(esc(st.q || 'Choose'), '')}<div class="gopts">${o.map(x => `<button data-a="wpick" data-v="${esc(x)}"><span>${esc(SKILLNOTE[x] || x)}</span></button>`).join('')}</div>`; }
  }
  return '';
}
function rollMod(c, st){ let v = num(st.add), t = st.add ? (st.addWhy || '') : '';
  if(st.stat && num(c[st.stat])){ v += num(c[st.stat]); t = STAT[st.stat]; }
  if(st.stat && c.g.blockPen && ['pm','km','tm'].includes(st.stat)){ v -= 2; t = t ? t + ', you blocked last time' : 'you blocked last time'; } for(const [d, cond, why] of st.mods || []) if(test(c, cond)){ v += d; t = t ? t + ', ' + why : why; }
  if(st.shur && c.g.ench && has(c, 'Enchanted Shuriken')){ v += 1; t = t ? t + ', Enchanted Shuriken' : 'Enchanted Shuriken'; } return {v, t}; }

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
  ${Ls.length ? `<h4>Go back and try again</h4><p class="hint">Back to where you stood as you arrived; the dice fall afresh.</p><div class="gopts">${Ls.map((x, j) => `<button data-a="wrewind" data-v="${x.i}"><span>${j === 0 ? 'Try section ' + esc(x.sec) + ' again' : 'Back to section ' + esc(x.sec)}</span></button>`).join('')}</div>` : ''}</div>`; }
function rulingsPanel(c){ const R = (book(c) || {}).rulings || []; if(!R.length) return ''; const cur = (F(c).rul || {});
  return `<details class="grules"><summary>Rulings (${R.length}): where the book can be read two ways</summary>${R.map(r => { const v = cur[r.k] || 'a'; return `<div class="grule"><p class="gq" style="font-size:16px">${esc(r.q)}</p>${r.why ? `<p class="hint">${esc(r.why)}</p>` : ''}<div class="chips">${['a','b'].map(o => `<button class="chip${v === o ? ' on' : ''}" data-a="wrule" data-v="${r.k}:${o}" aria-pressed="${v === o}">${esc(r[o])}</button>`).join('')}</div></div>`; }).join('')}</details>`; }
const useOf = (c, it) => { const U = (book(c) || {}).use || {}; for(const k in U) if(nk(k) === nk(it)) return U[k]; return null; };
function chart(c){ const busy = !c.g || c.g.over || (c.g.q[0] && WAITS.includes(c.g.q[0].t) && c.g.q[0].t !== 'choose');
  const rows = [['Endurance', `${num(c.end)} of ${num(c.endI)}`], ['Inner Force', num(c.ifc)], ['Fate Modifier', (num(c.fate) >= 0 ? '+' : '') + num(c.fate)], ['Punch, Kick, Throw', `${sgn(c.pm)}, ${sgn(c.km)}, ${sgn(c.tm)}`], ['Shuriken', num(c.shur)], ['Gold', num(c.gold)], ['Skills', sk(c).join(', ') || 'none'], ['Carrying', inv(c).join(', ') || 'nothing']];
  const bk = book(c) || {}; for(const r of (bk.statusLines ? bk.statusLines(c) : [])) rows.push(r);
  const use = inv(c).map((x, i) => [x, i, useOf(c, x)]).filter(([x, i, u]) => u && !busy && (!u.if || test(c, u.if)));
  return `<details class="gstat"><summary>Your character sheet</summary><div class="gsum">${rows.map(([k, v]) => `<div class="crow"><span class="ck">${esc(k)}</span><span class="cv">${esc(String(v))}</span></div>`).join('')}</div>${use.length ? `<div class="acts">${use.map(([x, i, u]) => `<button data-a="wuse" data-v="${i}">${esc(u.label || 'Use the ' + x)}</button>`).join('')}</div>` : ''}</details>`; }
const sgn = v => (num(v) >= 0 ? '+' : '') + num(v);

/* ---------- setting out ---------- */
function newHero(c, bk){ const H0 = (bk && bk.hero) || {}; c.endI = c.end = 20; c.ifc = c.ifcI = 5; c.fate = 0; c.pm = 0; c.km = 0; c.tm = 0; c.shur = H0.shur != null ? H0.shur : 5; c.gold = 0; c.skills = ['Shurikenjitsu']; c.inv = (H0.tools || TOOLS).slice().concat(H0.inv || []); c.sf = {}; c.done = c.done || {}; c.carry = c.carry || null; c.maps = c.maps || {}; c.wotReady = true; c.wotFor = keyFor(c); }
function setupView(c, key){ const bk = B()[key]; if(!bk) return '';
  if(!c.wotReady || c.wotFor !== key){ const cc = canCarry(c, key), k = c.carry || {}, H0 = bk.hero || {};
    const carryL = cc ? `${L('Avenger, as you left him at the end of ' + esc(B()[bk.prev].title), `Endurance ${k.endI} and Inner Force restored by Kwon; Fate ${sgn(k.fate)}; Punch, Kick, Throw ${sgn(k.pm)}, ${sgn(k.km)}, ${sgn(k.tm)}; ${k.shur} Shuriken; skills ${esc((k.skills || []).join(', '))}; carrying ${esc((k.inv || []).join(', ') || 'nothing')}.`)}` : '';
    const newL = L(cc ? 'A new ninja' : 'Avenger, ninja of Kwon', `You begin with 20 Endurance, 5 Inner Force, a Fate Modifier of 0, Punch, Kick and Throw Modifiers of 0${H0.note ? '' : ', five Shuriken and the Ninja tools'}. Shurikenjitsu is always yours; you choose three more skills.${H0.note ? ' ' + esc(H0.note) : ''}`);
    return `${carryL}${newL}<div class="acts">${cc ? '<button class="go big" data-a="wcarry">Carry on as this ninja</button>' : ''}<button class="${cc ? '' : 'go big'}" data-a="wnew">${cc ? 'Begin with a new ninja' : 'Make your ninja'}</button></div>`; }
  const ch = sk(c).filter(s => s !== 'Shurikenjitsu');
  return `<div class="gsum">${[['Endurance', num(c.endI)], ['Inner Force', num(c.ifc)], ['Fate Modifier', sgn(c.fate)], ['Punch, Kick, Throw', `${sgn(c.pm)}, ${sgn(c.km)}, ${sgn(c.tm)}`], ['Shuriken', num(c.shur)], ['Ninja tools', inv(c).join(', ')]].map(([k, v]) => `<div class="crow"><span class="ck">${esc(k)}</span><span class="cv">${esc(String(v))}</span></div>`).join('')}</div>
    <h3>Choose three skills</h3><p class="hint">Shurikenjitsu is always taught. ${ch.length < 3 ? `${3 - ch.length} left to choose.` : 'All chosen.'}</p>
    <div class="gopts">${SKILLS.slice(1).map(s => { const on = ch.includes(s); return `<button data-a="wskill" data-v="${esc(s)}"${on ? ' class="on"' : ''}${!on && ch.length >= 3 ? ' disabled' : ''}><span>${esc(SKILLNOTE[s] || s)}<small class="gknow">${esc(SKILLHINT[s] || '')}</small></span>${on ? '<b aria-label="chosen">✓</b>' : ''}</button>`; }).join('')}</div>
    <div class="acts"><button class="go big" data-a="wstart"${ch.length === 3 ? '' : ' disabled'}>Begin</button></div>`; }
function card(c){
  const key = c.g ? c.g.book : keyFor(c), bk = B()[key]; if(!bk) return '';
  const map = api.mapView ? api.mapView(c, key) : '';
  if(!c.g) return `<section class="pn guide"><h2>Guided play</h2>${api.cover ? api.cover(key) : ''}${setupView(c, key)}${map}</section>`;
  const g = c.g, ss = g.sec === 'start' ? 'Before you begin' : 'Section ' + esc(String(g.sec));
  return `<section class="pn guide"><div class="ghd"><h2>${ss}</h2><span class="ghl">${Object.keys(((c.maps||{})[g.book]||{n:{}}).n).length > 1 ? '<button class="link" data-a="gtomap">Map</button>' : ''}${api.pdfOpen && api.pdfOpen() ? '' : '<button class="link" data-a="gpage">Show your book</button>'}</span></div>
  ${g.sec === 'start' && api.cover ? api.cover(key) : ''}<div class="gstep">${stepView(c)}</div>${api.lastRoll ? api.lastRoll() : ''}
  ${g.log.length ? `<ol class="grecent">${g.log.slice(0, 3).map(l => `<li>${esc(l)}</li>`).join('')}</ol>` : ''}
  ${chart(c)}${map}${rulingsPanel(c)}
  <details class="glog"><summary>What happened (${g.log.length})</summary><ol>${g.log.slice().reverse().map(l => `<li>${esc(l)}</li>`).join('')}</ol></details></section>`;
}

/* ---------- actions ---------- */
const Acts = {
  wnew(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g) return; newHero(c, bk); },
  /* carry on with the ninja who won the last book */
  wcarry(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g || !canCarry(c, key)) return; const k = clone(c.carry);
    c.endI = k.endI || 20; c.end = c.endI; c.ifcI = k.ifcI || 5; c.ifc = k.ifc; c.fate = k.fate; c.pm = k.pm; c.km = k.km; c.tm = k.tm; c.shur = k.shur; c.gold = k.gold; c.skills = k.skills; c.inv = k.inv; c.sf = k.sf || {};
    const msg = bk.carryIn ? bk.carryIn(c, H) : ''; c.wotReady = true; c.wotFor = key; start(c, key); if(msg) say(c, msg); },
  wskill(c, v){ if(c.g || !SKILLS.slice(1).includes(v)) return; const S_ = sk(c); const i = S_.indexOf(v); if(i >= 0){ S_.splice(i, 1); return; } if(S_.filter(s => s !== 'Shurikenjitsu').length >= 3) return; S_.push(v); },
  wstart(c){ const key = keyFor(c), bk = B()[key]; if(!bk || c.g || sk(c).filter(s => s !== 'Shurikenjitsu').length !== 3) return; start(c, key); },
  wchoose(c, i){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'choose') return; const o = st.o[num(i)]; if(!o || (o[2] && !test(c, o[2]))) return; c.g.q.shift(); c.g.q.unshift(...clone(o[1] || [])); run(c); },
  wgoto(c){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'goto') return; st.go = 1; run(c); },
  wroll(c){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'roll') return; const d = roll(st.n || 2), m = rollMod(c, st), v = sum(d) + m.v;
    rec(st.q || 'Roll', d, 6, m.v, m.t); c.g.lastRoll = v; say(c, `You roll ${d.join(' + ')}${m.v ? ` ${m.v > 0 ? '+' : '−'} ${Math.abs(m.v)}` : ''} = ${v}.`); if(st.k) F(c)[st.k] = v;
    if(st.shur && (st.lose || rul(c, 'rShur') === 'b')){ c.shur = Math.max(0, num(c.shur) - num(st.shur)); if(c.g.ench){ const i = inList(inv(c), 'Enchanted Shuriken'); if(i >= 0) inv(c).splice(i, 1); } say(c, `Shuriken left: ${num(c.shur)}.`); }
    if(st.hurt){ const h = st.hurt, x = foes(c)[h.id] = foes(c)[h.id] || {n:h.n, end:num(h.end), end0:num(h.end)}; x.end = Math.max(0, x.end - v); say(c, `${x.n} −${v} Endurance (${x.end}).`); }
    c.g.ench = 0; c.g.q.shift(); const row = (st.tbl || []).find(r => v >= r[0] && v <= r[1]); if(row){ const s = clone(row[2]); markWait(s); c.g.q.unshift(...s); } run(c); },
  wfate(c){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'fate') return; const fm = st.setFate != null ? num(st.setFate) : num(c.fate), d = roll(2), v = sum(d) + fm + num(st.add), b_ = book(c), fo = b_ && b_.fateForce ? b_.fateForce(c) : null, ok = fo === false ? false : fo === true ? true : v >= 7;
    rec('Fate Roll', d, 6, fm + num(st.add), ok ? 'Fate smiles on you' : 'Fate turns her back on you'); say(c, `Fate Roll ${v}: ${ok ? 'Fate smiles on you' : 'Fate turns her back on you'}.`);
    c.g.q.shift(); const s = clone(ok ? st.y || [] : st.n || []); markWait(s); c.g.q.unshift(...s); run(c); },
  wally(c){ allyRoll(c); }, wallyd(c){ allyRoll(c); },
  wtgt(c, v){ const st = c.g && c.g.q[0], A = c.g && c.g.atk; if(!st || st.t !== 'atk' || !st.foes || !A || A.ph !== 'roll') return; const y = st.foes.find(y => y.id === v); if(y && foe(c, v) && foe(c, v).end > 0) A.tgt = v; },
  wench(c){ if(!c.g || !has(c, 'Enchanted Shuriken')) return; const st = c.g.q[0]; if(st && st.t === 'atk' && c.g.atk) c.g.atk.ench = !c.g.atk.ench; else if(st && st.t === 'roll' && st.shur) c.g.ench = !c.g.ench; },
  wif(c){ const A = c.g && c.g.atk; if(!A || A.ph !== 'roll' || num(c.ifc) <= 0) return; A.useIF = !A.useIF; },
  watk(c){ atkRoll(c); }, wdmg(c){ dmgRoll(c); },
  wfa(c){ faRoll(c); }, wfad(c){ faDmg(c); }, wtake(c){ const A = c.g && c.g.fa; if(!A || A.ph !== 'block') return; faTake(c); }, wblock(c){ faBlock(c); },
  wnum(c){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'num') return; const el = typeof document !== 'undefined' && document.getElementById('wnum'); const raw = el ? el.value : c._num, v = num(raw); if(raw === '' || raw == null || v < num(st.min) || (st.max && v > st.max)) return; c.g.q.shift(); F(c)[st.k] = v; run(c); },
  wlose(c, v){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'lose') return; const i = inList(inv(c), v); if(i < 0) return; inv(c).splice(i, 1); say(c, `${v} is gone.`); st.done = num(st.done) + 1; if(st.done >= num(st.n || 1) || !loseOpts(c, st).length) c.g.q.shift(); run(c); },
  wpick(c, v){ const st = c.g && c.g.q[0]; if(!st || st.t !== 'pick') return; if(st.from === 'skills'){ if(!SKILLS.includes(v) || hasS(c, v) || (st.not || []).includes(v)) return; sk(c).push(v); say(c, `You gain the skill of ${v}.`); } else { if(!(st.o || []).includes(v)) return; F(c)[st.k] = v; say(c, v); }
    c.g.q.shift(); const s = st.then ? clone(st.then[v] || st.then['*'] || []) : []; markWait(s); c.g.q.unshift(...s); run(c); },
  wuse(c, i){ const it = inv(c)[num(i)], u = it && useOf(c, it); if(!u || !c.g || c.g.over) return; if(u.if && !test(c, u.if)) return; if(!u.keep) inv(c).splice(num(i), 1); say(c, `You use the ${it}.`); if(u.ep) chg(c, 'end', u.ep, {why:it}); if(u.fn) u.fn(c, H); },
  wrule(c, v){ const [k, o] = String(v).split(':'); const R = (book(c) || B()[keyFor(c)] || {}).rulings || []; if(!R.some(r => r.k === k) || !['a','b'].includes(o)) return; const f = F(c); f.rul = f.rul || {}; f.rul[k] = o; if(c.g) say(c, `Ruling: ${R.find(r => r.k === k)[o]}.`); },
  wrewind(c, i){ if(!c.g || !c.g.over) return; snapBack(c, i); },
  wagain(c){ c.g = null; c.wotReady = false; },
  wnext(c){ const bk = book(c); if(!bk || !bk.next || !B()[bk.next]) return; const nb = B()[bk.next]; c.book = nb.title; c.g = null; c.path = []; c.wotFor = bk.next; c.wotReady = false; },
  wquit(c){ c.g = null; }
};
return {card, A:Acts, keyFor, start, enter, run, test, stepView,
  label:c => ({l:c.g ? c.g.sec : '', n:'', wm:false}),
  pageFor:(c, np) => { const key = c.g ? c.g.book : keyFor(c), bk = B()[key]; if(!bk || !bk.pdfPage) return 1; return bk.pdfPage(c.g ? c.g.sec : 'start', np); }};
};
