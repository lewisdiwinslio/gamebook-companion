/* Guided play for Steve Jackson's Sorcery! (Fighting Fantasy rules: Skill, Stamina, Luck, attack strength, three-letter spells).
   Book files (books/sor1.js ...) hold the mechanics of each section; no text from the books is reproduced.
   One hero plays through all four books: Skill, Stamina, Luck, gold, provisions, items and what happened (flags) carry forward. */
window.SORG = function(api){
const {esc, rnd, roll, sum, num, rec} = api;
const B = () => window.BOOKS || {};
const book = c => c.g && B()[c.g.book];
const d6 = () => rnd(6);
const clone = o => JSON.parse(JSON.stringify(o));
const norm = s => String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const say = (c, t) => { c.g.log.unshift(t); c.g.log = c.g.log.slice(0, 80); };

/* the Sorcery! Spell Book: code, what it does, Stamina cost, the artefact it needs */
const SPELLS = {
  ZAP:['A bolt of lightning from the fingertip',4], HOT:['A fireball thrown at an enemy',4], FOF:['A protective force-field',4], WAL:['An invisible wall against physical things',4],
  LAW:['Takes control of a non-intelligent creature for a while',4], DUM:['Makes a creature clumsy with whatever it holds',4], BIG:['Swells your body to three times its size',2],
  WOK:['Turns a coin on your wrist into a shield',1,'Gold Piece'], DOP:['Opens a locked door',2], RAZ:['Makes an edged blade razor-sharp: double damage',1,'Beeswax'],
  SUS:['Warns of traps',2], SIX:['Makes six images of you',2], JIG:['Makes a creature dance while you play',1,'Bamboo Flute'], GOB:['Creates Goblins from their teeth',1,'Goblin Teeth'],
  YOB:['Creates a Giant from its tooth',1,"Giant's Tooth"], GUM:['Makes glue super-sticky',1,'Vial of Glue'], HOW:['Shows the safest way out',2], DOC:['Strengthens a healing potion',1,'Medicinal Potion'],
  DOZ:['Slows a creature to a sixth of its speed',2], DUD:['Creates illusory treasure',2], MAG:['Turns aside most magic spells',2], POP:['Charges pebbles to explode',1,'Pebbles'],
  FAL:['Lets you float down gently from a fall',2], DIM:['Muddles a creature\'s mind',2], FOG:['Blinds creatures in a closed room',2], MUD:['Turns sand into quicksand',1,'Sand'],
  NIF:['Fills the air with a stench (wear nose plugs)',1], TEL:['Reads minds',1,'Cloth Skullcap'], GAK:['Fills an opponent with terror',1,'Black Facemask'], SAP:['Saps an opponent\'s will to win',2],
  GOD:['Makes creatures like you',1,'Jewel of Gold'], KIN:['Makes a double of a creature to fight it',1,'Gold-Backed Mirror'], PEP:['Doubles or trebles your strength with Fire Water',1,'Potion of Fire Water'],
  ROK:['Turns a creature to stone with Stone Dust',1,'Stone Dust'], NIP:['Makes you three times as quick with Yellow Powder',1,'Yellow Powder'], HUF:['A great wind from the Galehorn',1,'Galehorn'],
  FIX:['Holds a creature or object fast',1,'Staff of Oak Sapling'], NAP:['Sends a living creature to sleep',1,'Brass Pendulum'], ZEN:['Lets you float in the air',1,'Jewel-Studded Medallion'],
  YAZ:['Makes you invisible',1,'Pearl Ring'], SUN:['Makes the Sun Jewel glow',1,'Sun Jewel'], KID:['Casts an illusion',1,'Bracelet of Bone'], RAP:['Lets you speak with non-human creatures',1,'Green-Haired Wig'],
  YAP:['Lets you speak with animals',1,'Green-Haired Wig'], ZIP:['Moves you a short way in an instant',1,'Ring of Green Metal'], FAR:['Shows the near future',1,'Orb of Crystal'],
  RES:['Brings the dead back to life with Holy Water',1,'Holy Water'], ZED:['Unknown: cast only once in all history',7]
};
const BASIC = ['ZAP','FOF','LAW','DUM','HOT','WAL'];

/* ---------- the hero ---------- */
const wiz = c => !!c.mage && c.sys!=='ff' && !(c.sf && c.sf.noSpells);
const isFF = c => c.sys==='ff';
const POT = {skill:['Potion of Skill','Skill'], strength:['Potion of Strength','Stamina'], fortune:['Potion of Fortune','Luck']};
const F = c => (c.sf = c.sf || {});                       /* flags that last the whole campaign */
const inv = c => (c.inv = c.inv || []);
const nk = s => norm(s).replace(/s$/,'');
const findItem = (c, n) => { const k = nk(n); return inv(c).findIndex(x => nk(x)===k || nk(String(x).replace(/\s*\(.*\)$/,''))===k); };
const has = (c, n) => findItem(c, n) >= 0;
function addItem(c, n){ inv(c).push(n); say(c, `You take: ${n}.`); mark(c, n); markK(c, 'find'); }
function dropItem(c, n){ const i = findItem(c, n); if(i < 0) return false; const x = inv(c).splice(i, 1)[0]; say(c, `${x} is gone.`); return true; }
const cap = (v, m) => Math.min(v, m);
const lkMin = c => num((c.sf||{}).lkFloor);
function chg(c, a, n, o){ o = o || {}; const I = a+'I', b = num(c[a]);
  if(o.init){ c[I] = num(c[I]) + n; if(n < 0) c[a] = Math.min(b + (o.both===false?0:n), num(c[I])); else c[a] = b + n; }
  else if(a==='st' && n > 0 && F(c).noHeal){ if(!o.quiet) say(c, 'The trembling disease: you regain no Stamina.'); return 0; }
  else if(n > 0 && !o.over) c[a] = Math.min(b + n, Math.max(num(c[I]), b));
  else if(a==='st' && n < 0 && !o.spell && num(F(c).xloss)) c[a] = b + n - num(F(c).xloss);
  else if(a==='st' && n < 0 && F(c).venom){ c[a] = b + 2*n; if(!o.quiet) o.why = (o.why ? o.why + ', ' : '') + 'doubled by the venom'; }
  else c[a] = b + n;
  if(a!=='st' && num(c[a]) < 0) c[a] = 0;
  if(a==='lk' && n < 0 && lkMin(c) && num(c.lk) < lkMin(c)) c.lk = Math.max(num(c.lk), Math.min(lkMin(c), b));
  const nm = {sk:'Skill', st:'Stamina', lk:'Luck'}[a];
  if(!o.quiet) say(c, `${nm} ${b} → ${c[a]}${o.init?` (Initial ${nm} now ${c[I]})`:''}${o.why?' · '+o.why:''}.`);
  return num(c[a]) - b; }
const dead = c => num(c.st) <= 0;

/* ---------- tests used in a section's choices ---------- */
function test(c, t){
  if(Array.isArray(t)) return t.every(x => test(c, x));
  if(typeof t==='function') return !!t(c);
  t = String(t); if(t[0]==='!') return !test(c, t.slice(1));
  if(t.includes('|')) return t.split('|').some(x => test(c, x));
  const bk = book(c) || {};
  let m;
  if((m = t.match(/^rul:(\w+):([ab])$/))) return rulOf(c, m[1])===m[2];
  if((m = t.match(/^has:(.+)$/))) return has(c, m[1]);
  if((m = t.match(/^f:(.+)$/))) return !!F(c)[m[1]];
  if((m = t.match(/^(gold|st|sk|lk|prov|stI|skI|lkI|n:\w+)(>=|<=|>|<|=)(-?\d+)$/))){ const v = m[1].startsWith('n:') ? num(F(c)[m[1].slice(2)]) : num(c[m[1]]); const n = +m[3]; return m[2]==='>=' ? v>=n : m[2]==='<=' ? v<=n : m[2]==='>' ? v>n : m[2]==='<' ? v<n : v===n; }
  if((m = t.match(/^afford:(\d+)$/))) return num(c.gold) >= +m[1] || inv(c).some(x => { const k = String(x).match(/worth (\d+) gold/i); return k && +k[1] >= +m[1]; });
  if(t==='armed') return !!wpn(c);
  if((m = t.match(/^w:(.+)$/))){ const k = nk(m[1]); return [wpn(c)].concat(c.sorWs||[]).some(w => w && nk(w.n).includes(k)); }
  if(t==='items') return inv(c).length > 0;
  if(t==='sword') return !!(wpn(c) && wpn(c).sword);
  if(t==='wiz') return wiz(c);
  if(t==='war') return !wiz(c);
  if(t==='libra') return !libraUsed(c);
  if((m = t.match(/^seen:(.+)$/))) return !!(((c.maps||{})[c.g.book]||{n:{}}).n[m[1]]);
  if(bk.test){ const r = bk.test(c, t); if(r!==undefined) return !!r; }
  return false;
}
/* curses and diseases: each book lists the flags it uses; lifting one may also undo what it did */
const CURSE = {xloss:c => {}, skCurse:c => { const n = num(F(c).skCurse); if(n){ c.sk = num(c.sk) + n; } }, plague:c => {}};
function cure(c, only){ const bk = book(c)||{}, ks = only || Object.keys(CURSE).concat(bk.curses || []); for(const k of ks){ if(F(c)[k]){ if(CURSE[k]) CURSE[k](c); if(bk.curseFx && bk.curseFx[k]) bk.curseFx[k](c); delete F(c)[k]; } } }
const cursed = c => Object.keys(CURSE).concat((book(c)||{}).curses || []).some(k => F(c)[k]);
const libraUsed = c => !!F(c).noLibra || !!(c.libra || {})[c.g ? c.g.book : ''];
function useLibra(c){ c.libra = c.libra || {}; c.libra[c.g.book] = true; }

/* ---------- map, as the other guides keep it ---------- */
const mapOf = (c, key) => { c.maps = c.maps || {}; return c.maps[key] = c.maps[key] || {n:{}, e:{}}; };
function markK(c, k){ if(!c.g || !c.g.sec || c.g.sec==='start') return; const M = mapOf(c, c.g.book), n = M.n[c.g.sec] = M.n[c.g.sec] || {v:0, notes:[]}; n.k = n.k || {}; n.k[k] = 1; }
function nearMark(c){ if(!c || !c.g || c.g.over) return; const mx = num(c.stI), v = num(c.st); if(mx > 0 && v > 0 && v <= Math.max(2, Math.floor(mx/4))) markK(c, 'near'); }
function mark(c, txt){ if(!c.g || !c.g.sec || c.g.sec==='start') return; const M = mapOf(c, c.g.book), n = M.n[c.g.sec] = M.n[c.g.sec] || {v:0, notes:[]}; if(!n.notes.includes(txt)){ n.notes.push(txt); n.notes = n.notes.slice(-5); } }

/* helpers a book's own rules may call */
const H = {rul:(...a)=>rulOf(...a), say:(...a)=>say(...a), test:(...a)=>test(...a), chg:(...a)=>chg(...a), hurt:(...a)=>hurt(...a), addItem:(...a)=>addItem(...a), dropItem:(...a)=>dropItem(...a), has:(...a)=>has(...a), F:(...a)=>F(...a), finish:(...a)=>finish(...a), enter:(...a)=>enter(...a), rec:(...a)=>rec(...a), roll:(...a)=>roll(...a), d6:()=>d6(), rnd:n=>rnd(n), inv:c=>inv(c)};

/* ---------- sections ---------- */
function keyFor(c){ const b = B(), n = norm(c.book); if(!n) return null; for(const k in b){ if(b[k].sys!==(c.sys||'sor')) continue; const t = norm(b[k].title); if(t && (n===t || n.includes(t) || t.includes(n))) return k; } return null; }
function start(c, key){
  const bk = B()[key];
  c.g = {book:key, sec:null, q:[], log:[], fight:null, over:null, st0:num(c.st), gold0:num(c.gold), inv0:inv(c).slice()};
  c.path = c.path || []; F(c);
  if(bk.begin) bk.begin(c);
  enter(c, bk.start);
}
/* every "turn to" the book makes waits for a tap, so the reader can read the section first; a choice the reader taps goes straight there */
function markWait(a){ if(!Array.isArray(a)) return; for(const x of a){ if(!x || typeof x!=='object') continue; if(x.t==='goto' || x.t==='call'){ if(/^\d+$/.test(String(x.to))) x.w = 1; continue; }  /* a lettered id is the guide's own split of one section: no turn */ if(x.t==='choose'){ for(const o of x.o || []) if(Array.isArray(o[1])) markWait(o[1].filter(y => y && y.t!=='goto')); continue; }
  for(const k of ['y','n','win','lose','after','lowTo','winRowTo','loseRowTo']) if(Array.isArray(x[k])) markWait(x[k]);
  if(x.winBy && Array.isArray(x.winBy.late)) markWait(x.winBy.late); if(x.foeAt && Array.isArray(x.foeAt.to)) markWait(x.foeAt.to);
  if(Array.isArray(x.tbl)) for(const r of x.tbl) markWait(r[2]); } }
function enter(c, id){
  const bk = book(c), sec = bk.S[id];
  if(typeof globalThis.__enterHook==='function') globalThis.__enterHook(id);
  if(!sec){ say(c, `Section ${id} is missing from the guide. Tell Claude about it.`); c.g.q = []; return; }
  if(id!=='start' && num(c.st) > 0) snapTake(c, id, `Skill ${num(c.sk)}, Stamina ${num(c.st)}, Luck ${num(c.lk)}`);
  const from = c.g.sec; c.g.prev = from; c.g.sec = id; c.g.fight = null;
  if(id!=='start'){ c.path.push(id); c.path = c.path.slice(-400); }
  { const M = mapOf(c, c.g.book); if(!M.n[id]){ M.k = num(M.k)+1; M.n[id] = {v:0, notes:[], o:M.k}; } M.n[id].v++;
    if(from && from!==id){ const k = from+'>'+id; M.e[k] = (M.e[k]||0)+1; } }
  let steps = clone(sec.s || []); markWait(steps);  /* a plain "turn to" waits for the reader */
  if(bk.onEnter){ const pre = bk.onEnter(c, id); if(pre && pre.length) steps = pre.concat(steps); }
  if(id==='start' || /^\d+$/.test(String(id))) say(c, id==='start' ? (bk.startLine || `You begin ${bk.title}.`) : `Turn to ${id}.`);
  c.g.q = steps; run(c);
}
function finish(c, kind, why){
  const bk = book(c); c.g.over = kind; c.g.q = []; c.g.fight = null;
  c.done = c.done || {}; c.done[c.g.book] = kind;
  const L = api.lib(), lid = bk.id; L[lid] = L[lid] || {}; L[lid].own = true; L[lid].st = kind==='win' ? 'done' : 'dead';
  if(kind==='win'){ mark(c, 'end of the book'); say(c, why || `You have come through ${bk.title}.`); }
  else { mark(c, 'died here'); markK(c, 'dead'); say(c, why || 'Your adventure ends here.'); }
}
function hurt(c, n, why){ chg(c, 'st', -n, {why}); if(dead(c)){ finish(c, 'dead', 'Your Stamina is gone. Your adventure ends here.'); return true; } return false; }

/* dice a step waits for the player to tap */
function needsDice(c, st){
  if(!st || st.go) return false;
  switch(st.t){ case 'luck': case 'skill': case 'roll': case 'stD': case 'dice': return true;
    case 'gold': case 'prov': return typeof st.n==='string';
    case 'fn': { const bk = book(c); return !!(bk.fnDice && bk.fnDice[st.f]); } }
  return false;
}
const diceN = s => { const m = String(s||'').match(/^(\d*)d6/); return m ? +(m[1]||1) : 1; };
const rollD = s => { const m = String(s).match(/^(\d*)d6([+-]\d+)?$/); const r = roll(m ? +(m[1]||1) : 1); return {r, t: sum(r) + num(m && m[2])}; };
function diceLabel(c, st){
  switch(st.t){
    case 'luck': return [st.q || 'Test your Luck', 2, `Luck ${num(c.lk)}: you are Lucky on ${num(c.lk)} or less`];
    case 'skill': return [st.q || 'Test your Skill', 2, num(st.mod)===1 ? `Skill ${num(c.sk)}: you succeed on less than ${num(c.sk)}` : num(st.mod) ? `Skill ${num(c.sk)}: you succeed on ${num(c.sk) - num(st.mod)} or less` : `Skill ${num(c.sk)}: you succeed on ${num(c.sk)} or less`];
    case 'roll': return [st.q || 'Roll the dice', diceN(st.d), ''];
    case 'stD': return [st.q || `Roll ${st.d} for the Stamina you lose`, diceN(st.d), ''];
    case 'dice': return [st.q || 'Roll the dice', diceN(st.d), ''];
    case 'gold': return [st.q || `Roll ${st.n} for the Gold Pieces`, diceN(st.n), ''];
    case 'prov': return [st.q || `Roll ${st.n}`, diceN(st.n), ''];
    case 'fn': return book(c).fnDice[st.f](c, st);
  }
  return ['Roll the dice', 2, ''];
}

function run(c){
  let guard = 0;
  while(c.g.q.length && !c.g.over && guard++ < 300){
    const st = c.g.q[0];
    if(needsDice(c, st)) return;
    switch(st.t){
      case 'note': c.g.q.shift(); say(c, st.x); break;
      case 'goto': if(st.w && !st.go) return; c.g.q.shift(); return enter(c, String(st.to));
      case 'end': c.g.q.shift(); return finish(c, st.k || 'dead', st.x);
      case 'st': c.g.q.shift(); if(st.n < 0){ chg(c, 'st', st.n, {why:st.why, spell:st.spell, init:st.init, both:st.both}); if(dead(c)){ finish(c, 'dead', st.spell ? 'Casting the spell drains the last of your Stamina.' : 'Your Stamina is gone. Your adventure ends here.'); return; } } else chg(c, 'st', st.n, {over:st.over, init:st.init, why:st.why}); break;
      case 'sk': c.g.q.shift(); chg(c, 'sk', st.n, {over:st.over, init:st.init, both:st.both, why:st.why}); break;
      case 'lk': c.g.q.shift(); chg(c, 'lk', st.n, {over:st.over, init:st.init, why:st.why}); break;
      case 'stD': { c.g.q.shift(); const x = rollD(st.d); rec(st.q || 'Stamina lost', x.r, 6, x.t - sum(x.r)); const n = x.t * (st.mul||1); if(st.heal){ chg(c, 'st', n, {why:st.why}); break; } if(hurt(c, n, st.why || `rolled ${x.t}`)) return; break; }
      case 'gold': { c.g.q.shift(); let n = st.n; if(typeof n==='string'){ const x = rollD(n); n = x.t * (st.mul||1); rec(st.q || 'Gold Pieces', x.r, 6, x.t - sum(x.r)); }
        if(n < 0){ const k = Math.min(num(c.gold), -n); c.gold = num(c.gold) - k; say(c, `You pay ${k} Gold Piece${k===1?'':'s'}. Gold ${c.gold}.`); }
        else { c.gold = num(c.gold) + n; say(c, `+${n} Gold Piece${n===1?'':'s'}. Gold ${c.gold}.`); mark(c, `${n} gold`); markK(c, 'find'); } break; }
      case 'goldAll': c.g.q.shift(); say(c, `All your gold is gone (${num(c.gold)}).`); c.gold = 0; break;
      case 'prov': { c.g.q.shift(); let n = st.n; if(typeof n==='string'){ const x = rollD(n); n = x.t; rec(st.q||'Provisions', x.r, 6, 0); } const b = num(c.prov); c.prov = Math.max(0, b + n); say(c, n >= 0 ? `+${n} meal${n===1?'':'s'} of Provisions (${c.prov}).` : `You lose ${b - c.prov} meal${b-c.prov===1?'':'s'} of Provisions (${c.prov} left).`); break; }
      case 'item': c.g.q.shift(); for(const n of [].concat(st.n)) addItem(c, n); break;
      case 'drop': c.g.q.shift(); for(const n of [].concat(st.n)) dropItem(c, n); break;
      case 'dropAll': c.g.q.shift(); { const keep = [].concat(st.keep||[]); const lost = inv(c).filter(x => !keep.some(k => nk(k)===nk(x))); c.inv = inv(c).filter(x => keep.some(k => nk(k)===nk(x))); if(lost.length) say(c, `Gone: ${lost.join(', ')}.`); } break;
      case 'flag': c.g.q.shift(); F(c)[st.k] = st.v===undefined ? true : st.v; break;
      case 'unflag': c.g.q.shift(); delete F(c)[st.k]; break;
      case 'count': c.g.q.shift(); F(c)[st.k] = num(F(c)[st.k]) + (st.n==null ? 1 : st.n); break;
      case 'if': c.g.q.shift(); c.g.q.unshift(...(test(c, st.c) ? (st.y||[]) : (st.n||[]))); break;
      case 'again': { c.g.q.shift(); const sec = book(c).S[String(st.to)]; if(!sec) return enter(c, String(st.to)); const from = c.g.sec; if(from !== String(st.to)) c.g.prev = from; c.g.sec = String(st.to); c.path.push(c.g.sec);
        { const M = mapOf(c, c.g.book); if(M.n[c.g.sec]) M.n[c.g.sec].v++; if(from && from!==c.g.sec){ const k = from+'>'+c.g.sec; M.e[k] = (M.e[k]||0)+1; } }
        let ss = clone(sec.s); const i = sec.again!=null ? sec.again : ss.findIndex(x => x.t==='choose' || x.t==='fight'); ss = ss.slice(Math.max(0, i)); if(st.pre) ss = st.pre.concat(ss);
        say(c, `Back to ${st.to}${st.x?': '+st.x:''}.`); c.g.q = ss; break; }
      case 'wpn': { c.g.q.shift(); const old = wpn(c); if(st.keep && old) { c.sorWs = c.sorWs || []; c.sorWs.push(old); } c.sorW = st.w ? Object.assign({}, st.w) : null; say(c, st.w ? `You now fight with: ${st.w.n}.` : 'You have no weapon now.'); break; }
      case 'wDrop': { c.g.q.shift(); const k = nk(st.n); const w = wpn(c); if(w && nk(w.n).includes(k)){ say(c, `${w.n} is gone.`); c.sorW = (c.sorWs||[]).length ? c.sorWs.shift() : null; if(c.sorW) say(c, `You fight with the ${c.sorW.n} now.`); } else { const i = (c.sorWs||[]).findIndex(x => nk(x.n).includes(k)); if(i >= 0){ say(c, `${c.sorWs[i].n} is gone.`); c.sorWs.splice(i, 1); } } break; }
      case 'wpnAdd': c.g.q.shift(); c.sorWs = c.sorWs || []; c.sorWs.push(Object.assign({}, st.w)); say(c, `You carry a spare weapon: ${st.w.n}.`); if(!wpn(c)){ c.sorW = c.sorWs.pop(); say(c, `You take up the ${c.sorW.n}.`); } break;
      case 'pay': { c.g.q.shift(); const n = st.n; if(num(c.gold) >= n){ c.gold = num(c.gold) - n; say(c, `You pay ${n} Gold Piece${n===1?'':'s'}. Gold ${c.gold}.`); } else if(st.upTo){ const g = num(c.gold); c.gold = 0; say(c, g ? `You have only ${g}: you pay it all.` : 'You have no gold to pay.'); } else { const g = inv(c).find(x => { const m = String(x).match(/worth (\d+) gold/i); return m && +m[1] >= n; }); if(g){ dropItem(c, g); say(c, `You pay with the ${g.replace(/\s*\(.*\)$/,'').replace(/ worth.*$/,'')}, and get no change.`); } else say(c, 'You cannot pay.'); } break; }
      case 'libraUse': c.g.q.shift(); if(!libraUsed(c)){ useLibra(c); say(c, 'You call on Libra. She will not answer again in this book.'); } break;
      case 'cure': c.g.q.shift(); cure(c, st.only); say(c, st.x || 'Your curses and diseases are lifted.'); break;
      case 'restore': c.g.q.shift(); for(const a of st.a || ['sk','st','lk']){ if(a==='st' && F(c).noHeal){ say(c, 'The trembling disease: your Stamina does not come back.'); continue; } c[a] = Math.max(num(c[a]), num(c[a+'I'])); } say(c, 'Restored to your Initial scores.'); break;
      case 'fn': { c.g.q.shift(); const r = book(c).fn[st.f](c, st, H); if(r === 'stop') return; if(Array.isArray(r)){ markWait(r); c.g.q.unshift(...r); } if(c.g.over) return; break; }
      case 'luck': { c.g.q.shift(); if(st.cake){ F(c).cake = num(F(c).cake) - 1; if(F(c).cake <= 0){ delete F(c).cake; dropItem(c, 'Oatmeal Cake'); } say(c, 'You eat half the oatmeal cake: Lucky.'); delete F(c)._luck12; c.g.q.unshift(...st.y); break; } const r = roll(2); F(c)._luck12 = r[0]===6 && r[1]===6; const t = sum(r) + luckMod(c) + num(st.mod), ok = t <= num(c.lk); rec(st.q || 'Test your Luck', r, 6, luckMod(c) + num(st.mod), ok ? 'Lucky' : 'Unlucky'); if(!st.free && !(F(c).talisman && !ok)) c.lk = Math.max(Math.min(lkMin(c), num(c.lk)), num(c.lk) - 1);
        say(c, `Test your Luck: ${t}. ${ok?'Lucky':'Unlucky'}.${st.free?'':` Luck is now ${c.lk}.`}`); c.g.q.unshift(...(ok ? st.y : st.n)); break; }
      case 'skill': { c.g.q.shift(); const r = roll(2), t = sum(r) + num(st.mod), ok = t <= num(c.sk); rec(st.q || 'Test your Skill', r, 6, num(st.mod), ok ? 'Success' : 'Failure');
        say(c, `Test your Skill: ${t}${st.mod?` (with ${st.mod>0?'+':''}${st.mod})`:''} against ${num(c.sk)}. ${ok?'You succeed':'You fail'}.`); c.g.q.unshift(...(ok ? st.y : st.n)); break; }
      case 'roll': { c.g.q.shift(); const x = rollD(st.d); rec(st.q || 'Roll', x.r, 6, x.t - sum(x.r)); say(c, `${st.q || 'You roll'}: ${x.t}.`); if(st.k) F(c)[st.k] = x.t;
        let steps = null; if(st.tbl){ for(const [lo, hi, s] of st.tbl) if(x.t >= lo && x.t <= hi){ steps = s; break; } } c.g.q.unshift(...(steps || st.else || [])); break; }
      case 'dice': { c.g.q.shift(); const x = rollD(st.d); rec(st.q || 'Roll', x.r, 6, x.t - sum(x.r)); F(c)[st.k || '_roll'] = x.t; say(c, `${st.q || 'You roll'}: ${x.t}.`); break; }
      case 'choose': { const ok = st.o.filter(o => !o[2] || test(c, o[2])), sp = (st.sp||[]).some(x => wiz(c) || (x[0]==='VIK' && F(c).vik));
        if(!ok.length && !sp && !st.free){ c.g.q.shift(); if(st.none) c.g.q.unshift(...st.none); else if(c.g.prev && c.g.prev!==c.g.sec){ const pv = c.g.prev; say(c, 'None of these choices fits what you have: you must have turned here by mistake.'); c.g.q.unshift({t:'choose', q:'Go back?', o:[['Go back to ' + pv, [{t:'again', to:pv}]]]}); } else { say(c, 'There is no way on from here.'); } break; }
        return; }
      case 'eat': return;
      case 'lose': if(!loseOpts(c, st).length){ c.g.q.shift(); say(c, 'You have nothing it can take.'); break; } return;
      case 'ate': { c.g.q.shift(); const n = F(c).ate && st.n2!=null ? st.n2 : st.n; F(c).ate = true; chg(c, 'st', n, {why:st.why || 'a meal'}); break; }
      case 'call': { if(st.w && !st.go) return; c.g.q.shift(); c.g.stack = c.g.stack || []; c.g.stack.push({q:c.g.q.slice(), sec:c.g.sec}); c.g.q = []; return enter(c, String(st.to)); }
      case 'ret': { c.g.q.shift(); const r = (c.g.stack||[]).pop(); if(r){ say(c, `Back to ${r.sec}.`); c.g.sec = r.sec; c.g.q = r.q; } else { const bk = book(c); c.g.q.unshift({t:'num', q:'Turn to the reference you noted before this fight', min:1, max:num(bk && bk.last) || 400, k:'_ret', goto:true, btn:'Turn to it'}); } break; }
      case 'num': return;
      case 'peek': return;
      case 'fight': if(!c.g.fight) startFight(c, st); return;
      default: c.g.q.shift(); say(c, `(Step ${st.t} is not known.)`);
    }
  }
  if(!c.g.q.length && !c.g.over) say(c, 'The guide has nothing more for this section. Tell Claude about it.');
}

/* items a 'lose' step may take: from a list, from the spell artefacts, or anything; gold or Provisions only when nothing else is left */
const ARTE = () => [...new Set(Object.values(SPELLS).map(s => s[2]).filter(Boolean))];
function loseOpts(c, st){ let o = inv(c).slice();
  if(st.only==='spell') o = o.filter(x => ARTE().some(a => nk(a)===nk(x) || nk(x).startsWith(nk(a))) || (book(c).magicItems||[]).some(a => nk(a)===nk(x)));
  else if(Array.isArray(st.only)) o = o.filter(x => st.only.some(a => nk(a)===nk(x)));
  if(st.notFood) o = o.filter(x => !/fruit|provision|meal|bread|food|vittles|berries|meatball/i.test(String(x)));
  if(!o.length && st.money){ if(num(c.gold) > 0) o.push('$gold'); if(num(c.prov) > 0) o.push(st.prov1 ? '$prov1' : '$prov'); }
  if(st.gold1 && num(c.gold) > 0) o.push('$gold1');
  return o; }

/* ---------- combat, as the rules in every Sorcery! book give it ---------- */
/* the weapon in your hand: {n, atk (Attack Strength bonus), dmg (wound size), sword, edge}. No weapon at all costs 4 Skill. */
const W0 = {n:'Sword', atk:0, dmg:2, sword:true, edge:true};
const wpn = c => c.sorW === undefined ? (c.sorW = Object.assign({}, W0)) : c.sorW;
function wpnAtk(c){ const w = wpn(c); if(!w){ const bk = book(c); return bk && bk.noWeapon ? bk.noWeapon(c) : -4; } return num(w.atk) + (F(c).armband && w.sword ? 2 : 0) + num(w.blunt ? -w.blunt : 0); }
function startFight(c, st){
  const foes = st.foes.map((x, i) => Object.assign({}, x, {st0:x.st, id:i, wins:0, hits:0}));
  const champs = (st.champs||[]).map((x, i) => Object.assign({}, x, {st0:x.st, id:'c'+i}));
  const allies = (st.allies||[]).map((x, i) => Object.assign({}, x, {st0:x.st0||x.st, id:'a'+i}));
  if(st.key && F(c)._mid && F(c)._mid[st.key]){ const m = F(c)._mid[st.key]; foes.forEach((x, i) => { if(m.foes[i]!=null) x.st = m.foes[i]; }); champs.forEach((x, i) => { if(m.champs[i]!=null) x.st = m.champs[i]; }); allies.forEach((x, i) => { if(m.allies && m.allies[i]!=null) x.st = m.allies[i]; }); }
  c.g.fight = {foes, champs, allies, mode:st.mode || (foes.length>1 ? 'seq' : 'one'), rnd:0, won:0, lost:0, last:null, lostRow:0, wonRow:0, pend:null, skB:num(F(c)._skNext)};
  if(F(c)._skNext){ say(c, `This fight your Skill is ${F(c)._skNext>0?'+':''}${F(c)._skNext}.`); delete F(c)._skNext; }
  { const bk0 = book(c); if(bk0 && bk0.fightStart) bk0.fightStart(c, st, c.g.fight, {say, F}); }
  const nm = foes.map(f => `${f.n} (Skill ${f.sk}, Stamina ${f.st})`).join(', ');
  if(st.key && F(c)._mid && F(c)._mid[st.key]){ c.g.fight.rnd = num(F(c)._mid[st.key].rnd); c.g.fight.odFrom = c.g.fight.rnd; say(c, 'The fight goes on.'); return; }
  say(c, `Fight: ${nm}.${st.mode==='all'?' They attack together.':''}${allies.length?` On your side: ${allies.map(x=>x.n).join(', ')}.`:''}${champs.length?` Fighting for you: ${champs.map(x=>`${x.n} (Skill ${x.sk}, Stamina ${x.st})`).join(', ')}.`:''}`);
}
const fSt = c => c.g.q[0];
/* a first Attack Round won or lost without dice: the step's own rule, or the book's (asked again once the round is fought) */
function firstOf(c, st, f){ const bf = book(c).firstRound ? book(c).firstRound(c, st, f) : null, bo = bf && typeof bf==='object' ? bf : {r:bf}, s0 = st.first && (!st.firstIf || test(c, st.firstIf)) ? st.first : null; return {fr: s0 || bo.r || null, fwhy: s0 ? st.firstWhy : bo.why}; }
/* the roll asked for before a round: the step's own, or a book's roll before the first round (such as a clumsiness check) */
const preName = (c, st, f) => st.preRoll || (f && f.rnd===0 && book(c) && book(c).fightPre ? book(c).fightPre(c, st, f) : null) || null;
const needPre = (c, st, f) => { const p = preName(c, st, f); return !!p && f.preAt!==f.rnd+1 && f.rnd+1 >= num(st.preRoll ? st.preRollFrom||1 : 1); };
const alive = f => f.foes.filter(x => x.st > 0);
/* foes that are parts of one creature (a Scorpion's two pincers) share one Stamina: a wound to either is a wound to it */
const shSync = (st, f, x) => { if(st && st.shared && f && x) f.foes.forEach(y => { y.st = x.st; }); };
const champ = f => (f.champs||[]).find(x => x.st > 0);
const adj = (c, st, kind, x, v) => { const bk = book(c); return bk && bk.fightAdj ? bk.fightAdj(c, st, kind, x, v, c.g.fight) : v; };
function skillNow(c, st){ const f = c.g.fight; let k = num(c.sk) * (st.skMul||1) + num(st.skMod) + wpnAtk(c) + num(f && f.skB); if(f && st.youPhase && f.rnd < st.youPhase.rounds) k += num(st.youPhase.mod); return adj(c, st, 'sk', f ? alive(f)[0] : null, k); }
function foeSk(c, st, x){ const f = c.g.fight; let k = num(x.sk); if(x.skNow!=null) k = x.skNow; if(st.phase && f.rnd <= st.phase.rounds){ if(st.phase.sk!=null) k = st.phase.sk; if(st.phase.mul) k = Math.floor(num(x.sk) * st.phase.mul); } return adj(c, st, 'foe', x, k + num(st.foeSkMod)); }
function myDmg(c, st){ if(st.noDmg) return 0; const w = wpn(c); let d = num(st.dmg) || (w ? num(w.dmg) || 2 : 2); if(st.dmgMul) d *= st.dmgMul; return adj(c, st, 'dmg', null, d); }
function fightRound(c, pick, forced){
  const st = fSt(c), f = c.g.fight; if(!st || !f || f.pend || (f.held && !forced)) return;
  if(!forced && F(c).gauntlet && num(c.st) < 5 && !champ(f)){ const yr0 = roll(2); f.held = {yr:yr0, pick}; rec('Your Attack Strength dice', yr0, 6, 0); say(c, `You roll ${yr0[0]} and ${yr0[1]}. Your Gauntlet of Weaponry lets you roll one of them again.`); return; }
  if(needPre(c, st, f)) return;
  const live = st.front ? alive(f).slice(0, st.front) : alive(f); if(!live.length) return;
  const tgt = f.mode==='all' ? (live.find(x => String(x.id)===String(pick)) || live[0]) : live[0];
  f.rnd++;
  if(f.rnd===1 && !forced){ const {fr, fwhy} = firstOf(c, st, f);
    if(fr==='win' || fr==='lose'){ const out = [];
      if(fr==='win'){ const d = myDmg(c, st); tgt.st -= d; tgt.hits++; f.won++; f.wonRow++; f.lostRow = 0; f.last = {t:'hit', id:tgt.id, d}; shSync(st, f, tgt); out.push(`You win the first Attack Round: you wound ${tgt.n}, −${d}, Stamina ${Math.max(0,tgt.st)}`); }
      else { for(const x of (f.mode==='all' ? live : [tgt])){ const d = adj(c, st, 'foeDmg', x, num(x.dmg) || num(st.foeDmg) || 2); const lost = -chg(c, 'st', -d, {quiet:true}); x.wins++; f.lost++; f.lostRow++; f.wonRow = 0; f.last = {t:'wound', id:x.id, d:lost}; out.push(`You lose the first Attack Round: ${x.n} wounds you, −${lost}, Stamina ${num(c.st)}`); } }
      say(c, `Round 1: ${out.join('; ')}.` + (fwhy ? ' ' + fwhy : '')); return nextPend(c, st, f); } }
  if(st.preRound){ const r = book(c).fn[st.preRound](c, st, f, {say, F, d6}); if(Array.isArray(r)) return endFight(c, r); }
  const ch = champ(f), who = ch ? ch.n : 'You';
  const od = st.oneDie && f.rnd <= num(st.oneDie.rounds) + num(f.odFrom) ? st.oneDie : null;
  const ys = ch ? num(ch.sk) : skillNow(c, st), yr = forced || roll(od && (ch ? od.champ : od.you) ? 1 : (!ch && num(st.youDice)) || 2), you = sum(yr) + ys;
  const out = []; let hitTgt = null; const hurtBy = [];
  const busy = new Set(); { const al = (f.allies||[]).filter(a => a.st > 0).length; let k = 0; for(const x of live){ if(x!==tgt && k < al){ busy.add(x); k++; } } }
  for(const x of (f.mode==='all' ? live.filter(x => !busy.has(x)) : [tgt])){
    const fr = st.foeFixed ? [] : roll(od && od.foe ? 1 : 2), fs = st.foeFixed ? num(st.foeFixed) : foeSk(c, st, x), fa = sum(fr) + fs; (f.fd = f.fd && f.fd._r===f.rnd ? f.fd : {_r:f.rnd})[x.id] = fr; f.yd = yr; if(st.foeAt && fa >= st.foeAt.v) f.foeHit = true;
    if(!f.as || f.as.rnd!==f.rnd) f.as = {rnd:f.rnd, you, them:{}}; f.as.them[x.id] = fa;
    if(x===tgt) rec(`Attack round ${f.rnd}${ch?': '+ch.n:''}`, yr, 6, ys, '', {you, name:x.n, dice:fr, adds:fs, tot:fa});
    if(you > fa || (st.tieWin && you===fa && x===tgt && !ch)){ if(x===tgt) hitTgt = x; else out.push(`you fend off ${x.n} (${fa})`); }
    else if(fa > you || (st.tieHurtAt!=null && fa===you && num(c.st) <= st.tieHurtAt && !ch)) hurtBy.push(x);
    else out.push(x===tgt ? `${ch?ch.n+' and ':'you and '}${x.n} both ${you}: no harm done` : `you fend off ${x.n} (${fa})`);
  }
  /* a book where a double on your Attack Strength roll kills outright (Creature of Havoc): no wounds either way that round */
  const dbl = !ch && (typeof book(c).doubleKill==='function' ? book(c).doubleKill(c, st) : book(c).doubleKill) && !st.noDouble && yr.length===2 && yr[0]===yr[1] && tgt && tgt.st > 0;
  if(dbl){ hurtBy.length = 0; hitTgt = null; out.length = 0; }
  /* those fighting on your side each take on a foe: one you are not striking if there is one, otherwise yours */
  const allyOut = [];
  for(const a of (f.allies||[]).filter(a => a.st > 0)){
    const others = live.filter(x => x!==tgt && x.st > 0 && !x._tk), x = others[0] || tgt; if(x!==tgt) x._tk = true;
    const ar = roll(2), aa = sum(ar) + num(a.sk), fr = roll(2), fa2 = sum(fr) + foeSk(c, st, x);
    if(aa > fa2){ x.st -= 2; allyOut.push(`${a.n} wounds ${x.n} (${aa} to ${fa2}): Stamina ${Math.max(0,x.st)}`); }
    else if(fa2 > aa){ if(x!==tgt || f.mode!=='all'){ a.st -= 2; allyOut.push(`${x.n} wounds ${a.n} (${fa2} to ${aa}): Stamina ${Math.max(0,a.st)}`); } }
    else allyOut.push(`${a.n} and ${x.n} trade no blows`); }
  for(const x of live) delete x._tk;
  f.last = null;
  if(!ch && F(c).thirdArm && tgt && tgt.st > 0){ const yr2 = roll(2), you2 = sum(yr2) + ys, fr2 = roll(2), fa2 = sum(fr2) + foeSk(c, st, tgt); if(you2 > fa2){ const d2 = myDmg(c, st); tgt.st -= d2; shSync(st, f, tgt); out.push(`your third arm\'s weapon wounds ${tgt.n} (${you2} to ${fa2}): −${d2}`); } }
  if(hitTgt){ const d = ch ? (num(ch.dmg) || 2) : myDmg(c, st); hitTgt.st -= d; shSync(st, f, hitTgt); if(st.onHit && !ch) f.pend = {fn:st.onHit, who:'foe', d, to:hitTgt.id}; hitTgt.hits++; f.won++; f.wonRow++; f.lostRow = 0; if(!ch) f.last = {t:'hit', id:hitTgt.id, d};
    out.unshift(`${ch?ch.n+' wounds':'You wound'} ${hitTgt.n} (${you}): −${d}, Stamina ${Math.max(0,hitTgt.st)}`); }
  for(const x of hurtBy){ const d = adj(c, st, 'foeDmg', x, num(x.dmg) || num(st.foeDmg) || 2); if(d <= 0){ out.push(`${x.n} cannot touch you`); continue; } if(st.noHurt){ out.push(`${x.n} dodges your blow`); continue; }
    if(ch){ ch.st -= d; out.push(`${x.n} wounds ${ch.n}: −${d}, Stamina ${Math.max(0,ch.st)}`); if(st.onWound) f.pend = {fn:st.onWound, who:ch.id, d, from:x.id}; continue; }
    const lost = -chg(c, 'st', -d, {quiet:true}); x.wins++; f.lost++; f.lostRow++; f.wonRow = 0;
    f.last = f.last && f.last.t==='hit' ? f.last : {t:'wound', id:x.id, d:lost}; out.push(`${x.n} wounds you: −${lost}, Stamina ${num(c.st)}`);
    const ow = st.onWound || (book(c).onWoundAll && book(c).onWoundAll(c, st)); if(ow && !f.pend) f.pend = {fn:ow, who:'you', d:lost, from:x.id}; else if(ow) (f.pend2 = f.pend2 || []).push({fn:ow, who:'you', d:lost, from:x.id}); }
  if(dbl){ tgt.st = 0; shSync(st, f, tgt); tgt.hits++; f.won++; f.wonRow++; f.lostRow = 0; f.last = null; out.unshift(`a double ${yr[0]} (${you}): a death-dealing blow, ${tgt.n} dies at once`); }
  else if(!hitTgt && !hurtBy.length){ f.wonRow = 0; f.lostRow = 0; }
  say(c, `Round ${f.rnd}: ${out.concat(allyOut).join('; ')}.`);
  if(ch && ch.st <= 0) say(c, `${ch.n} is beaten.`);
  if(st.postRound && !f.pend){ const pr = book(c).fn[st.postRound](c, st, f, null, {say, chg, F, hurt, dbl}); if(pr && pr.label) f.pend = Object.assign({fn:st.postRound}, pr); }
  nextPend(c, st, f);
}
function nextPend(c, st, f){ for(;;){ if(!f.pend && f.pend2 && f.pend2.length) f.pend = f.pend2.shift(); if(!f.pend) break; const p = book(c).fn[f.pend.fn](c, st, f, null, {say, chg, F, hurt}); if(p && p.label){ Object.assign(f.pend, p); return; } f.pend = null; } after(c); }
/* Rulings: where the book's text can be read two ways, the book file lists them; the player may switch any one */
const rulOf = (c, k) => { const r = ((book(c)||{}).rulings||[]).find(x => x.k===k); if(!r) return 'a'; return ((c.sf||{}).rul||{})[k] || 'a'; };
function rulingsPanel(c){ const R = (book(c)||{}).rulings || []; if(!R.length) return '';
  return `<details class="grul"><summary>Rulings (${R.length}): where the book can be read two ways</summary>${R.map(r => { const v = rulOf(c, r.k);
    return `<div class="grrow"><p class="grq"><b>${esc(r.q)}</b></p>${r.why?`<p class="hint">${esc(r.why)}</p>`:''}<div class="grch">${[['a', r.a], ['b', r.b]].map(([w, t]) => `<button class="${v===w?'on':''}" data-a="sgrule" data-v="${esc(r.k)}" data-w="${w}" aria-pressed="${v===w}"><span>${v===w?'<b class="grpick">In use</b> ':''}${esc(t)}</span></button>`).join('')}</div></div>`; }).join('')}</details>`; }
function preRoll(c){ const st = fSt(c), f = c.g.fight; if(!st || !f || !needPre(c, st, f)) return; const P = book(c).fn[preName(c, st, f)]; const lab = P(c, st, f, null, {say, chg, F}); const r = roll((lab && lab.n) || 2); rec(lab && lab.label || 'Before the round', r, 6, 0); f.preAt = f.rnd + 1; const res = P(c, st, f, r, {say, chg, F, hurt}); if(Array.isArray(res)) return endFight(c, res); if(res==='dead'){ c.g.fight = null; return finish(c, 'dead'); } }
function pendRoll(c){ const st = fSt(c), f = c.g.fight; if(!st || !f || !f.pend) return; const p = f.pend, r = roll(p.n || 1); rec(p.label, r, 6, 0); const nx = book(c).fn[p.fn](c, st, f, r, {say, chg, F, hurt});
  if(nx && nx.end){ f.pend = null; return endFight(c, nx.end); } if(nx==='dead'){ c.g.fight = null; return finish(c, 'dead'); }
  if(nx && nx.label){ f.pend = Object.assign({}, p, nx); return; } f.pend = null; nextPend(c, st, f); }
function after(c){
  const st = fSt(c), f = c.g.fight; if(!st || !f) return;
  if(st.foeAt && f.foeHit){ say(c, `An Attack Strength of ${st.foeAt.v}.`); return endFight(c, st.foeAt.to || []); }
  if(st.onRound){ const r = book(c).fn[st.onRound](c, st, f, {say, chg, F, has}); if(Array.isArray(r)) return endFight(c, r); }
  if(dead(c)){ if(st.lose){ return endFight(c, st.lose); } c.g.fight = null; return finish(c, 'dead', 'You fall in the fight. Your adventure ends here.'); }
  if(st.downAt!=null) for(const x of f.foes) if(x.st > 0 && x.st <= st.downAt) x.st = 0;
  if((f.champs||[]).length && !champ(f) && st.champLose && !f.champDone){ f.champDone = true; if(alive(f).length) return endFight(c, st.champLose); }
  if(st.winWounds && f.won >= st.winWounds) return endFight(c, st.win || []);
  if(st.loseWounds && f.lost >= st.loseWounds) return endFight(c, st.lose || []);
  if(st.loseRow && f.lostRow >= st.loseRow) return endFight(c, st.loseRowTo || st.lose || []);
  if(st.winRow && f.wonRow >= st.winRow) return endFight(c, st.winRowTo || st.win || []);
  if(st.lowSt!=null && num(c.st) <= st.lowSt && st.lowTo) return endFight(c, st.lowTo);
  if(!alive(f).length){ for(const x of f.foes) mark(c, `beat ${x.n}`); markK(c, 'fight'); { const bkw = book(c); if(bkw && bkw.fightWon) bkw.fightWon(c, st, H); } if(st.winBy && f.rnd > st.winBy.rounds) return endFight(c, st.winBy.late || []); if(st.noLossTo && f.lost > 0) return endFight(c, st.noLossTo); return endFight(c, st.win || []); }
  if(st.rounds && f.rnd >= st.rounds) return endFight(c, st.after || []);
}
function endFight(c, steps){ const f = c.g.fight, st = fSt(c); c.g.lastFight = f ? {rnd:f.rnd, won:f.won, lost:f.lost} : null; F(c)._fRounds = f ? f.rnd : 0; if(f){ const a = alive(f); F(c)._foeSt = a.length ? a[0].st : 0; F(c)._foeSts = f.foes.map(x => Math.max(0, x.st)); F(c)._allySts = (f.allies||[]).map(x => Math.max(0, x.st)); if(st && st.key && F(c)._mid) delete F(c)._mid[st.key]; } c.g.fight = null; c.g.q.shift(); if(st && st.clear) for(const k of st.clear) delete F(c)[k]; c.g.q.unshift(...steps); run(c); }
function fightLuck(c){
  const f = c.g.fight, L = f && f.last; if(!L || L.luck || f.pend || !lastOn(f)) return;
  const r = roll(2), t = sum(r) + luckMod(c), ok = t <= num(c.lk); if(!(F(c).talisman && !ok)) c.lk = Math.max(Math.min(lkMin(c), num(c.lk)), num(c.lk) - 1); L.luck = true;
  rec('Test your Luck', r, 6, luckMod(c), ok ? 'Lucky' : 'Unlucky');
  const x = f.foes.find(y => y.id===L.id);
  if(L.t==='hit'){ if(ok){ x.st -= 2; say(c, `Lucky (${t}): a severe wound, 2 more off ${x.n}. Stamina ${Math.max(0,x.st)}. Luck ${c.lk}.`); } else { x.st += 1; say(c, `Unlucky (${t}): only a graze, ${x.n} gets 1 back. Stamina ${x.st}. Luck ${c.lk}.`); } shSync(fSt(c), f, x); }
  else { if(ok){ c.st = num(c.st) + 1; say(c, `Lucky (${t}): you take 1 less. Stamina ${c.st}. Luck ${c.lk}.`); } else { chg(c, 'st', -1, {quiet:true}); say(c, `Unlucky (${t}): a serious blow, more lost. Stamina ${c.st}. Luck ${c.lk}.`); } }
  after(c);
}
function fightEscape(c){
  const st = fSt(c), f = c.g.fight; if(!st || !f || !st.flee || f.pend) return;
  const fl = st.flee; if(fl.after && f.rnd < fl.after) return; if(fl.afterKill && f.foes.filter(x => x.st <= 0).length < fl.afterKill) return;
  if(!fl.free) chg(c, 'st', -2, {why:'the wound you take as you escape'});
  c.g.fight = null; c.g.q.shift();
  const fall = {t:'if', c:'st<=0', y:[{t:'end', x:'You fall as you try to get away.'}], n:[]};
  if(!fl.free && num(c.lk) > 0 && !st.noLuck){ say(c, fl.say || 'You escape, taking a wound as you go.');
    c.g.q.unshift({t:'choose', q:'You may Test your Luck on the wound you took as you fled', sub:'Lucky: it costs you only 1 Stamina. Unlucky: 1 more.', o:[['Test your Luck', [{t:'luck', q:'Test your Luck on the escape wound', y:[{t:'st', n:1, why:'Lucky: the wound is only a graze'}], n:[{t:'st', n:-1, why:'Unlucky: a serious wound'}]}, fall].concat(fl.to)], ['Leave it', [fall].concat(fl.to)]]}); return run(c); }
  if(dead(c)) return finish(c, 'dead', 'You fall as you try to get away.');
  say(c, fl.say || 'You escape.'); c.g.q.unshift(...fl.to); run(c);
}
function fightSpare(c){ const st = fSt(c), f = c.g.fight; if(!st || !f || !st.spare || f.pend) return; const sp = st.spare, x = alive(f)[0]; if(!x || x.st > sp.at || num(c.st) < num(sp.minSt)) return; c.g.fight = null; c.g.q.shift(); say(c, sp.say || `You spare ${x.n}.`); c.g.q.unshift(...sp.to); run(c); }
const luckMod = c => (F(c).luckyCharm ? -1 : 0);

/* ---------- what the player sees ---------- */
const IDLE = [[5,2],[3,6],[4,1],[6,3],[2,5],[1,4]];
const PIPS = {1:[[50,50]],2:[[29,29],[71,71]],3:[[28,28],[50,50],[72,72]],4:[[29,29],[71,29],[29,71],[71,71]],5:[[28,28],[72,28],[50,50],[28,72],[72,72]],6:[[30,26],[70,26],[30,50],[70,50],[30,74],[70,74]]};
const dieFace = v => `<svg class="die idle" viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="22" class="ds"/><rect x="4" y="4" width="92" height="84" rx="22" class="db"/>${PIPS[v].map(([x,y])=>`<circle cx="${x}" cy="${y-3}" r="8.5" class="pip"/>`).join('')}</svg>`;
function diceBtn(a, label, n, v, hint){ const k = Math.max(1, n||2), show = Math.min(k, 12), seed = label.length % 6, faces = []; for(let i=0;i<show;i++) faces.push(dieFace(IDLE[(seed+i)%6][i%2]));
  return `<button class="dicebtn" data-a="${a}"${v!=null?` data-v="${esc(v)}"`:''} data-n="${show}"><span class="dtray">${faces.join('')}</span><span class="dlab">${esc(label)}</span><span class="dhint">${esc(hint || `Tap to roll ${k} ${k===1?'die':'dice'}`)}</span></button>`; }
const L = (t, sub) => `<p class="gq">${t}</p>${sub?`<p class="hint" style="margin-top:4px">${sub}</p>`:''}`;
function seenNote(c, steps){
  const t = []; const v = x => { if(!x || typeof x!=='object') return; if(Array.isArray(x)) return x.forEach(v); if(x.t==='goto') t.push(String(x.to)); if(x.t==='choose') return; for(const k in x) v(x[k]); }; v(steps);
  const u = [...new Set(t)].filter(x => x!==c.g.sec); if(u.length!==1) return ''; const n = mapOf(c, c.g.book).n[u[0]]; if(!n) return '';
  return `<small class="gknow">${n.v>1?`Been here ${n.v} times`:'Been here'}${n.notes.length?': '+n.notes.map(esc).join(' · '):''}</small>`;
}
const lastOn = f => f.last && f.last.t==='hit' ? (f.foes.find(y => y.id===f.last.id) || {st:0}).st > 0 : true;  /* no Luck on a blow that has already killed */
const L2pre = (c, f, st) => f.last && !f.last.luck && !st.noLuck && lastOn(f) ? `<div class="acts">${diceBtn('sgluck', f.last.t==='hit' ? 'Test your Luck on that wound' : 'Test your Luck on that blow', 2, null, `Luck ${num(c.lk)}.`)}</div>` : '';
/* the battle card: Stamina bars for both sides and last round's Attack Strengths */
const barH = (v, mx, cls) => { const p = mx > 0 ? Math.max(0, Math.min(100, Math.round(100 * v / mx))) : 0; return `<span class="bbar ${cls||''}${p<=25?' low':''}"><i style="width:${p}%"></i></span>`; };
function battleCard(c, st, f){ const as = f.as && f.as.rnd===f.rnd ? f.as : null, ch = champ(f);
  const side = (x, mine) => { const a = as && as.them[x.id]; return `<div class="bfoe${x.st<=0?' out':''}"><span class="bn">${esc(x.n)}${mine?` <small>(${mine})</small>`:''} <small>Skill ${mine ? num(x.sk) : foeSk(c, st, x)}</small></span>${barH(Math.max(0,x.st), num(x.st0)||x.st)}<span class="bv">${Math.max(0,x.st)}<small>/${num(x.st0)||x.st}</small></span>${a!=null?`<span class="bas sm${as.you<a?' win':''}" title="Attack Strength last round">${a}</span>`:''}</div>`; };
  const youRow = `<div class="bfoe"><span class="bn">Stamina <small>Skill ${num(c.sk)} · Luck ${num(c.lk)}</small></span>${barH(num(c.st), num(c.stI)||num(c.st), 'you')}<span class="bv">${num(c.st)}<small>/${num(c.stI)}</small></span></div>`;
  const best = as ? Math.max(...Object.values(as.them)) : 0;
  return `<div class="bcard"><div class="bside"><div class="bhead">${esc(c.name||'You')}</div>${youRow}${(f.champs||[]).map(x => side(x, 'yours')).join('')}${(f.allies||[]).map(x => side(x, 'on your side')).join('')}${as?`<div class="bas${as.you>best?' win':''}"><small>Attack Strength, round ${as.rnd}</small>${as.you}</div>`:''}</div><div class="bvs">vs</div><div class="bside"><div class="bhead">${f.foes.length>1?'Your foes':'Your foe'}</div>${f.foes.map(x => side(x)).join('')}</div></div>`; }
function fightView(c, st){
  const f = c.g.fight, live = st.front ? alive(f).slice(0, st.front) : alive(f), ch = champ(f);
  const rows = f.foes.map(x => `<div class="crow"><span class="ck">${esc(x.n)}</span><span class="cv">Skill <b>${num(x.sk)}</b>${foeSk(c, st, x)!==num(x.sk) ? ` <small>(fights at ${foeSk(c, st, x)} here)</small>` : ''} · Stamina <b>${Math.max(0,x.st)}</b>/${x.st0}${x.st<=0?' · beaten':''}</span></div>`).join('')
    + (f.allies||[]).map(x => `<div class="crow"><span class="ck">${esc(x.n)} <small>(on your side)</small></span><span class="cv">Skill <b>${x.sk}</b> · Stamina <b>${Math.max(0,x.st)}</b>/${x.st0}${x.st<=0?' · beaten':''}</span></div>`).join('')
    + (f.champs||[]).map(x => `<div class="crow"><span class="ck">${esc(x.n)} <small>(yours)</small></span><span class="cv">Skill <b>${x.sk}</b> · Stamina <b>${Math.max(0,x.st)}</b>/${x.st0}${x.st<=0?' · beaten':''}</span></div>`).join('');
  const card = battleCard(c, st, f);
  const w = wpn(c);
  const notes = [st.note, ch ? `${ch.n} fights for you: you take no part until it falls.` : '', st.skMul>1 ? `Your Skill counts ${st.skMul} times over.` : '', st.skMod ? `Your Attack Strength is ${st.skMod>0?'+':''}${st.skMod} in this fight.` : '', wpnAtk(c) ? `${w ? w.n : 'Fighting without a weapon'}: ${wpnAtk(c)>0?'+':''}${wpnAtk(c)} to your Attack Strength.` : '', st.foeSkMod ? `The creature's Attack Strength is ${st.foeSkMod>0?'+':''}${st.foeSkMod}.` : '', st.phase ? `For the first ${st.phase.rounds} rounds it fights at ${st.phase.sk!=null ? 'Skill '+st.phase.sk : 'half Skill'}.` : '', myDmg(c, st)!==2 ? `Each wound you give does ${myDmg(c, st)}.` : '', st.foeDmg && st.foeDmg!==2 ? `Each wound you take costs ${st.foeDmg}.` : '', st.rounds ? (num(st.rounds)===1 ? 'The fight lasts one round at most.' : `The fight lasts ${st.rounds} rounds at most.`) : '', st.winWounds ? `Wound it ${st.winWounds} time${st.winWounds>1?'s':''} and you have won.` : '', st.loseWounds ? `If it wounds you ${st.loseWounds} time${st.loseWounds>1?'s':''}, the fight goes against you.` : ''].filter(Boolean);
  if(needPre(c, st, f) && !f.pend){ const lab = book(c).fn[preName(c, st, f)](c, st, f, null, {say, chg, F}) || {}; return `<div class="gfight"><p class="gfoe"><b>Combat</b>${f.rnd?` · round ${f.rnd}`:''}</p>${card}${notes.length?`<p class="hint">${notes.map(esc).join(' ')}</p>`:''}${diceBtn('sgpre', lab.label || 'Roll before the round', lab.n || 2, null, lab.hint)}${L2pre(c, f, st)}</div>`; }
  if(f.held) return `<div class="gfight"><p class="gfoe"><b>Combat</b> · round ${f.rnd+1}</p>${card}<p class="godds">You rolled ${f.held.yr[0]} and ${f.held.yr[1]}. Your Gauntlet of Weaponry lets you roll one die again.</p><div class="gopts"><button data-a="sgkeep" data-v="0"><span>Roll the ${f.held.yr[0]} again</span></button><button data-a="sgkeep" data-v="1"><span>Roll the ${f.held.yr[1]} again</span></button><button data-a="sgkeep" data-v="k"><span>Keep them</span></button></div></div>`;
  if(f.pend && f.pend.label) return `<div class="gfight"><p class="gfoe"><b>Combat</b> · round ${f.rnd}</p>${card}${diceBtn('sgpend', f.pend.label, f.pend.n || 1, null, f.pend.hint)}${f.pend.skip ? `<div class="acts"><button data-a="sgpendskip">${esc(f.pend.skip)}</button></div>` : ''}</div>`;
  const L2 = f.last && !f.last.luck && !st.noLuck && lastOn(f) ? `<div class="acts">${diceBtn('sgluck', f.last.t==='hit' ? 'Test your Luck on that wound: a severe wound on Lucky, a graze on Unlucky' : 'Test your Luck on that blow: take 1 less on Lucky, 1 more on Unlucky', 2, null, `Luck ${num(c.lk)}. You lose a Luck point either way. Or just fight on.`)}</div>` : '';
  const pick = f.mode==='all' && live.length > 1 && !ch;
  if(!f.rnd && !ch && !f.pend){ const {fr, fwhy} = firstOf(c, st, f); if(fr==='win' || fr==='lose'){ const tg = pick && fr==='win' ? live : [live[0]];
    return `<div class="gfight"><p class="gfoe"><b>Combat</b></p>${card}${notes.length?`<p class="hint">${notes.map(esc).join(' ')}</p>`:''}<p class="godds">${esc(fwhy || '')} ${fr==='win' ? 'You win the first Attack Round without a roll.' : 'You lose the first Attack Round without a roll.'}</p><div class="gopts">${tg.map(x => `<button data-a="sgfight" data-v="${esc(x.id)}"><span>${fr==='win' ? (pick ? 'Strike ' + esc(x.n) : 'Take the first Attack Round') : 'Take the blow'}</span></button>`).join('')}</div></div>`; } }
  const sp = st.spare, x0 = live[0], canSpare = sp && x0 && x0.st <= sp.at && num(c.st) >= num(sp.minSt);
  return `<div class="gfight"><p class="gfoe"><b>Combat</b>${f.rnd?` · round ${f.rnd}`:''}</p>${card}${notes.length?`<p class="hint">${notes.map(esc).join(' ')}</p>`:''}
    <p class="godds">${ch ? `${esc(ch.n)}: Skill <b>${ch.sk}</b>.` : `Your Attack Strength: two dice + <b>${skillNow(c, st)}</b>. Stamina <b>${num(c.st)}</b>, Luck <b>${num(c.lk)}</b>.`} The higher Attack Strength wounds the other.${f.mode==='all'?' All of them attack each round. You strike at one; against the others your roll only defends.':f.mode==='seq'?' You fight them one at a time.':''}</p>
    ${pick ? live.map(x => diceBtn('sgfight', `Attack ${x.n}`, 2, x.id, 'Tap to roll your two dice; the app rolls theirs')).join('') : diceBtn('sgfight', ch ? `${ch.n} fights a round` : f.rnd ? 'Fight the next round' : 'Fight the first round', ch ? 2 : (num(st.youDice) || 2), x0 && x0.id, ch ? 'Tap to roll its two dice; the app rolls the enemy\'s' : num(st.youDice)===3 ? 'Tap to roll your three dice; the app rolls the creature\'s' : st.foeFixed ? 'Tap to roll your two dice against its Attack Strength of ' + st.foeFixed : 'Tap to roll your two dice; the app rolls the creature\'s')}
    ${(st.midSp||[]).length && wiz(c) && (!st.midIf || test(c, st.midIf)) ? `<p class="hint">You may cast a spell during the fight:</p><div class="gopts spells">${st.midSp.map((x, i) => `<button data-a="sgmid" data-v="${i}"><span><b class="spc">${esc(x[0])}</b></span></button>`).join('')}</div>` : ''}
    ${ch ? '' : L2}${!ch && F(c).chain==='ready' && x0 && x0.st <= 3 && !st.noChain ? `<div class="acts"><button data-a="sgchain">Throw the Magical Chain round ${esc(x0.n)}</button></div>` : ''}${!ch && f.rnd===0 && num(F(c).darts) > 0 && !st.noDarts ? diceBtn('sgdart', `Throw an exploding dart at ${x0 ? x0.n : 'it'} (${num(F(c).darts)} left)`, 2, null, `Under your Skill of ${num(c.sk)} hits for 2 Stamina`) : ''}${(book(c).fightActs ? book(c).fightActs(c, st, f) : []).map((a, i) => a.noRoll ? `<div class="acts"><button data-a="sgfact" data-v="${i}">${esc(a.label)}</button>${a.hint?`<p class="hint">${esc(a.hint)}</p>`:''}</div>` : diceBtn('sgfact', a.label, a.n || 2, i, a.hint)).join('')}${canSpare ? `<div class="acts"><button data-a="sgspare">${esc(sp.label || 'Spare its life')}</button></div>` : ''}${st.flee && (!st.flee.after || f.rnd >= st.flee.after) && (!st.flee.afterKill || f.foes.filter(x => x.st <= 0).length >= st.flee.afterKill) ? `<div class="acts"><button data-a="sgflee">${esc(st.flee.label || 'Escape')}${st.flee.free ? '' : ' (it wounds you as you go: −2 Stamina)'}</button></div>` : ''}</div>`;
}
function stepView(c){
  const g = c.g, st = g.q[0];
  if(g.over){ const bk = book(c), nx = g.over==='win' && bk.next && B()[bk.next];
    return `<p class="gover ${g.over==='win'?'won':''}">${esc(g.log[0]||'')}</p>${g.over!=='win' ? recap(c) : ''}${summary(c)}<div class="acts">${nx?`<button class="go big" data-a="sgnext">Go on to ${esc(nx.title)}</button>`:''}${g.over!=='win'?`<button class="go big" data-a="sgagain">Start ${esc(bk.title)} again with a new hero</button>`:''}<button data-a="sgquit">Close this run</button></div>`; }
  if(g.fight) return fightView(c, st);
  if(!st) return '<p class="hint">Nothing to do here.</p>';
  if(needsDice(c, st)){ const [lab, n, hint] = diceLabel(c, st); return `${st.why?L(esc(st.why)):''}${diceBtn('sgdice', lab, n, null, hint)}${st.t==='luck' && num(F(c).cake) > 0 ? `<div class="acts"><button data-a="sgcake">Eat half the oatmeal cake instead: Lucky, with no roll (${num(F(c).cake)} half${num(F(c).cake)>1?'ves':''} left)</button></div>` : ''}`; }
  switch(st.t){
    case 'choose': {
      const ok = st.o.map((o, i) => [o, i]).filter(([o]) => !o[2] || test(c, o[2]));
      const sp = (st.sp||[]).map((x, i) => [x, i]).filter(([x]) => wiz(c) || (x[0]==='VIK' && F(c).vik));
      const ex = book(c).anyOpts ? book(c).anyOpts(c) : [];
      return `${L(esc(st.q || 'What do you do?'), st.sub ? esc(st.sub) : '')}<div class="gopts">${ok.map(([o, i]) => `<button data-a="sgchoose" data-v="${i}"><span>${esc(o[0])}${seenNote(c, o[1])}</span>${o[3]?`<b>${esc(o[3])}</b>`:''}</button>`).join('')}${ex.map((o, i) => `<button data-a="sgany" data-v="${i}"><span>${esc(o[0])}</span></button>`).join('')}</div>
        ${sp.length && wiz(c) && F(c).trembling && st._tr==null ? `<p class="hint">The trembling disease: to cast a spell here you must first roll a die. 1 to 5 picks the spell in that place from the left; a 6 lets you choose freely.</p>${diceBtn('sgtremble', 'Roll for your spell', 1, null, '')}` : sp.length ? `<p class="hint">${wiz(c) ? `${st._tr!=null && st._tr<6 ? 'The die gives you only this spell. ' : ''}${ok.length?'Or cast a spell. ':'Cast a spell. '}You choose by its three letters, from memory: the Spell Book stays at home. The section you turn to takes the spell's Stamina.` : 'Glandragor\'s friend Vik is one of the choices here.'}</p><div class="gopts spells">${sp.filter(([x, i]) => st._tr==null || st._tr>=6 || i===st._tr-1).map(([[k], i]) => `<button data-a="sgcast" data-v="${i}"><span><b class="spc">${esc(k)}</b></span></button>`).join('')}</div>` : ''}`; }
    case 'eat': if(F(c).noEat) return `${L('You cannot eat anything more today.')}<div class="gopts"><button data-a="sgeat" data-v="0"><span>Go on</span></button></div>`; return `${L(esc(st.q || 'You may eat a meal of Provisions'), `You have ${num(c.prov)} meal${num(c.prov)===1?'':'s'}. A meal here restores ${F(c).ate && st.n2!=null ? st.n2 : st.n} Stamina${st.n2!=null && st.n2!==st.n ? ` (${st.n} for your first meal of the day, ${st.n2} if you have eaten already)` : ''}.`)}<div class="gopts">${num(c.prov)>0?`<button data-a="sgeat" data-v="1"><span>Eat a meal</span><b>+${F(c).ate && st.n2!=null ? st.n2 : st.n}</b></button>${has(c,'Bomba')?`<button data-a="sgeat" data-v="2"><span>Eat a meal with the Bomba</span><b>+${2*(F(c).ate && st.n2!=null ? st.n2 : st.n)}</b></button>`:''}`:''}<button data-a="sgeat" data-v="0"><span>${num(c.prov)>0?'Don\'t eat':'You have nothing to eat'}</span></button></div>`;
    case 'lose': { const o = loseOpts(c, st), left = num(st.n||1) - num(st.done);
      if(!o.length) return `${L(esc(st.q || 'Choose what you lose'), 'You have nothing left to cross off.')}<div class="gopts"><button data-a="sgloseskip"><span>Go on</span></button></div>`;
      return `${L(esc(st.q || 'Choose what you lose'), `${left} more to cross off.`)}<div class="gopts">${o.map(x => `<button data-a="sglose" data-v="${esc(x)}"><span>${esc(x==='$gold'?`Your gold (${num(c.gold)})`:x==='$prov'?`Your Provisions (${num(c.prov)})`:x==='$prov1'?'One meal of Provisions':x==='$gold1'?`One Gold Piece (you have ${num(c.gold)})`:x)}</span></button>`).join('')}</div>`; }
    case 'peek': return `${L('You may look through the Spell Book now', 'Five minutes, as the book allows. You may not look at it again on this quest.')}${spellBook(c, true)}<div class="gopts"><button data-a="sgpeek"><span>Close the Spell Book</span></button></div>`;
    case 'call': return `<div class="gopts"><button data-a="sggoto"><span>Turn to ${esc(String(st.to))}</span></button></div>`;
    case 'goto': { const ex = book(c).anyOpts ? book(c).anyOpts(c) : []; return `<div class="gopts"><button data-a="sggoto"><span>Turn to ${esc(String(st.to))}</span></button>${ex.map((o, i) => `<button data-a="sgany" data-v="${i}"><span>${esc(o[0])}</span></button>`).join('')}</div>`; }
    case 'num': return `${L(esc(st.q), st.hint ? esc(st.hint) : '')}<div class="acts"><input type="number" inputmode="numeric" id="sgnum" min="${st.min||0}" max="${st.max||999}" style="max-width:9em"><button class="go big" data-a="sgnum">${esc(st.btn || 'OK')}</button></div>`;
  }
  return '';
}

/* the last few sections you arrived at, kept so that after a death you can go back and try again */
const SNAPS = 6;
function snapTake(c, id, line){ const g = c.g; if(!g) return; const L = g.snaps || [];
  if(L.length && L[L.length-1].sec === String(id) && L[L.length-1].n === (c.path||[]).length) return;
  const d = JSON.stringify(c, (k, v) => (k === 'maps' || k === 'snaps') ? undefined : v);
  L.push({sec:String(id), line, n:(c.path||[]).length, d}); g.snaps = L.slice(-SNAPS); }
function snapBack(c, i){ const g = c.g, L = (g && g.snaps) || [], x = L[num(i)]; if(!x) return false; const keep = L.slice(0, num(i)), maps = c.maps, d = JSON.parse(x.d);
  for(const k of Object.keys(c)) if(k !== 'maps') delete c[k]; Object.assign(c, d); c.maps = maps; c.g.snaps = keep; say(c, `You go back to section ${secLab(c, x.sec)} and try again.`); enter(c, x.sec); return true; }
const secLab = (c, id) => book(c).sectionLabel ? book(c).sectionLabel(id) : id;
/* a section that only ends the adventure is no place to go back to */
const doomSec = (c, id) => { const sec = book(c).S[id]; const st = sec && sec.s; if(!Array.isArray(st) || !st.length) return false; return st.some(x => x && x.t==='end') && st.every(x => x && ['note','end','flag','unflag','setFlag','hits','stat','ap','loseGear','drop','st','sk','lk'].includes(x.t)); };
function recap(c){ const g = c.g, L = (g.snaps || []).map((x, i) => Object.assign({i}, x)).filter(x => !doomSec(c, x.sec)).reverse(), ev = g.log.slice(0, 10).reverse();
  const trail = (c.path || []).slice(-8).map(x => esc(secLab(c, x)));
  return `<div class="grecap"><h4>How it happened</h4><ol class="glast">${ev.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${trail.length ? `<p class="hint">Your last steps: ${trail.join(' → ')}</p>` : ''}
  ${L.length ? `<h4>Go back and try again</h4><p class="hint">Back to where you stood as you arrived; the dice roll afresh.</p><div class="gopts">${L.map((x, j) => { const i = x.i; return `<button data-a="sgrewind" data-v="${i}"><span>${j===0?'Try section '+esc(secLab(c, x.sec))+' again':'Back to section '+esc(secLab(c, x.sec))}</span><b>${esc(x.line)}</b></button>`; }).join('')}</div>` : ''}</div>`; }
function summary(c){ const g = c.g; const rows = [['Sections', new Set(c.path.slice(-400)).size], ['Gold', `${num(c.gold)} (${num(c.gold)-num(g.gold0)>=0?'+':''}${num(c.gold)-num(g.gold0)})`], ['Scores', `Skill ${num(c.sk)}, Stamina ${num(c.st)}, Luck ${num(c.lk)}`], ['Carrying', inv(c).length ? inv(c).map(esc).join(', ') : 'nothing']];
  return `<div class="gsum">${rows.map(([k,v])=>`<div class="crow"><span class="ck">${k}</span><span class="cv">${v}</span></div>`).join('')}</div>`; }
function libraPanel(c){
  if(!c.g || c.g.over || libraUsed(c)) return `<p class="hint">Libra has helped you once in this book. She will listen again in the next one.</p>`;
  if(c.g.fight || needsDice(c, c.g.q[0])) return '';
  return `<details class="glibra"><summary>Call on Libra (once in this book)</summary><p class="hint">Your goddess will help once in each book: she restores your Skill, Stamina and Luck to their Initial scores, or lifts a curse or disease. When the book offers her help as a way out, that also counts as your one call.</p><div class="acts"><button data-a="sglibra" data-v="rev">Restore Skill, Stamina and Luck</button>${cursed(c) ? '<button data-a="sglibra" data-v="cure">Lift curses and diseases</button>' : ''}</div></details>`;
}
function spellBook(c, open){ return `<details class="gspells"${open?' open':''}><summary>The Spell Book: all 48 spells</summary><p class="hint">Study them now. Once you set off you choose spells by their three letters from memory, as the book's rules say: the app will not show this list again until you finish or die.</p><ul class="gspl">${Object.entries(SPELLS).map(([k, s]) => `<li><b>${k}</b> ${esc(s[0])} <span class="hint">· ${s[1]} Stamina${s[2]?` · needs ${esc(s[2])}`:''}</span></li>`).join('')}</ul></details>`; }

/* how good is this roll? exact odds from the rules: 2d6 + Skill each round, 2 Stamina per wound */
const D2 = (()=>{ const a = Array(13).fill(0); for(let i=1;i<=6;i++) for(let j=1;j<=6;j++) a[i+j]++; return a.map(x=>x/36); })();
let ODDS = {you:2, dbl:false};
function winOdds(sk, st, fs, fst){ let w = 0, l = 0, k = 0; for(let i=1;i<=6;i++) for(let j=1;j<=6;j++) for(let a=2;a<=12;a++){ const p = D2[a]/36, y = i+j+sk, b = a+fs; if(ODDS.dbl && i===j) k += p; else if(y > b) w += p; else if(y < b) l += p; }
  const W = Math.ceil(fst/2), L = Math.ceil(st/ODDS.you), T = w+l+k, pw = w/T, pk = k/T, M = {}; const f = (i,j) => { if(i>=W) return 1; if(j>=L) return 0; const q = i+','+j; return q in M ? M[q] : (M[q] = pk + pw*f(i+1,j) + (1-pw-pk)*f(i,j+1)); }; const r = f(0,0)*100; return r<1 ? 'under 1%' : r>99 ? 'over 99%' : 'about '+Math.round(r)+'%'; }
const luckOdds = L => { const r = D2.reduce((t,p,i)=>t+(i<=L?p:0),0)*100; return r>=100 ? 'every time' : r<1 ? 'under 1% of the time' : 'about '+Math.round(r)+'% of the time'; };
function sorGrade(r, two){ const v = two ? (r<=5?0:r<=6?1:r<=8?2:r<=10?3:4) : (r<=1?0:r<=2?1:r<=4?2:r<=5?3:4); return [['Poor','gbad'],['Below average','gmeh'],['Average',''],['Good','gok'],['Excellent','gok']][v]; }
function heroEval(c){ { const bk0 = book(c) || B()[keyFor(c)] || {}; ODDS = {you:bk0.youWound||2, dbl:!!bk0.doubleKill}; } const W = wiz(c), sk = num(c.skI), st = num(c.stI), lk = num(c.lkI), rs = sk-(W?4:6), rt = st-12, rl = lk-6;
  const o1 = winOdds(sk, st, 7, 6), o2 = winOdds(sk, st, 9, 10), o3 = winOdds(sk, st, 11, 12), l1 = luckOdds(lk), l3 = luckOdds(lk-2), hits = Math.ceil(st/ODDS.you);
  const gs = sorGrade(rs), gt = sorGrade(rt, true), gl = sorGrade(rl);
  const row = (k, v, g, t) => `<tr><th>${k}</th><td class="v">${v}</td><td><b class="gv ${g[1]}">${g[0]}.</b> ${t}</td></tr>`;
  const tbl = `<table class="sut">${row('Skill', sk, gs, `In a fight you would beat an ordinary foe (Skill 7, Stamina 6) ${o1} of the time, a fair fighter (Skill 9, Stamina 10) ${o2}, and a tough monster (Skill 11, Stamina 12) ${o3}.${W?' As a wizard you can often use a spell instead of fighting.':''}`)}${row('Stamina', st, gt, `You can take ${hits} wounds before you die.${W?' Every spell you cast costs Stamina too, so a wizard needs plenty.':''}`)}${row('Luck', lk, gl, `You would pass your first Test your Luck ${l1}. Each test costs 1 Luck, so after two tests you would pass ${l3}.`)}</table>`;
  let cls = '', t, x; const weakSk = rs<=2, weakSt = rt<=5;
  const who = isFF(c) ? 'hero' : 'warrior', noSp = isFF(c) ? '' : ', and a warrior has no spells to fall back on';
  if(W){ if(weakSt && rs<=2){ cls='bad'; t='A weak wizard'; x=`Low Skill and only ${st} Stamina to pay for spells and soak up wounds. Most players would roll again.`; }
    else if(rt>=9 && rs>=4){ cls='good'; t='A strong wizard'; x=`Plenty of Stamina to spend on spells, and enough Skill to fight when you must. Keep this one.`; }
    else if(weakSt){ cls='bad'; t='A fragile wizard'; x=`With only ${st} Stamina, a few spells and one bad fight will finish you. Most players would roll again.`; }
    else { t='A decent wizard'; x=`Playable. Stamina ${st} pays for a fair number of spells; roll again only if you want better odds.`; } }
  else { if(weakSk){ cls='bad'; t='A weak '+who; x=`With Skill ${sk} you lose most fights against anything tough (${o3} against a tough monster)${noSp}. Most players would roll again.`; }
    else if(rs>=5 && rt>=7){ cls='good'; t='A strong '+who; x=`Skill ${sk} wins most fights, and ${st} Stamina gives you room for mistakes. Keep this one.`; }
    else if(weakSt){ t='A risky '+who; cls='bad'; x=`Good enough Skill, but only ${st} Stamina leaves little room for bad rounds. Many players would roll again.`; }
    else { t='A decent '+who; x=`Playable: ${o2} against a fair fighter, ${o3} against a tough monster, and ${hits} wounds to spare. Roll again only if you want better odds.`; } }
  if(rl<=1) x += ` Luck ${lk} is low, so avoid testing it when you can.`;
  { const bkn = book(c) || B()[keyFor(c)] || {}; const nw = bkn.noWeapon ? num(bkn.noWeapon(c)) : 0; if(nw < 0 && bkn.w0===null) x += ` You start unarmed: until you find a weapon you fight at Skill ${sk + nw}, so the odds above are for when you are armed.`; }
  return `${tbl}<div class="gstep suv ${cls}"><p class="gq">${t}</p><p>${x}</p></div>`; }
function setupFF(c, key){
  const bk = B()[key], R = c.sorRolled && c.sorKey===key, pre = bk.pregens || [], needPot = bk.potion!==false;
  const nm = `<div class="fld"><label for="sgname">Your hero's name</label><input id="sgname" data-f="name" data-t="s" value="${esc(c.name==='New hero'?'':c.name||'')}" placeholder="Name your hero"><button type="button" data-a="suname" style="justify-self:start">Random name</button></div>`;
  const card0 = !R && num(c.skI) > 0 && ((c.flog||[]).length || (c.foes||[]).length) ? `<div class="acts"><button data-a="sgkeepcard">Use the scores already on this hero's card (Skill ${num(c.skI)}, Stamina ${num(c.stI)}, Luck ${num(c.lkI)})</button></div>` : '';
  const pg = pre.length ? `<h3>The book's own heroes</h3><p class="hint">${esc(bk.pregenNote || 'The book offers these ready-made heroes. Pick one, or roll your own.')}</p><div class="gopts">${pre.map((h, i) => `<button data-a="sgpregen" data-v="${i}"${R && c.ffPre===h.n ? ' class="on"' : ''}><span>${esc(h.n)}<small class="gknow">Skill ${h.sk} · Stamina ${h.st} · Luck ${h.lk}</small></span></button>`).join('')}</div>` : '';
  const kit = R ? `<div class="gsum"><div class="crow"><span class="ck">Weapon</span><span class="cv">${esc((typeof bk.weapon==='function' ? bk.weapon(c) : bk.weapon)||'Sword')}</span></div><div class="crow"><span class="ck">Carrying</span><span class="cv">${inv(c).map(esc).join(', ')||'nothing'}</span></div>${bk.prov0===0 && !num(c.prov) ? '' : `<div class="crow"><span class="ck">Provisions</span><span class="cv">${num(c.prov)} meal${num(c.prov)===1?'':'s'}</span></div>`}${num(c.gold)?`<div class="crow"><span class="ck">Gold</span><span class="cv">${num(c.gold)}</span></div>`:''}${(bk.setupRows ? bk.setupRows(c) : []).map(([k, v]) => `<div class="crow"><span class="ck">${esc(k)}</span><span class="cv">${esc(v)}</span></div>`).join('')}</div>` : '';
  const pot = R && needPot ? `<h3>Choose one potion</h3><p class="hint">${(bk.potDoses||2)===1 ? 'The bottle holds one measure. You may drink it at any time except in a battle.' : 'The bottle holds two measures. You may drink a measure at any time except in a battle.'}</p><div class="gopts">${Object.entries(POT).map(([k, P]) => `<button data-a="sgpotpick" data-v="${k}"${c.ffPot===k?' class="on"':''}><span>${esc(P[0])}<small class="gknow">${k==='fortune'?'Restores Luck and adds 1 to Initial Luck':'Restores '+P[1]+' to its Initial score'}</small></span></button>`).join('')}</div>` : '';
  const SP = bk.spellPick, spN = SP && R ? num(SP.count(c)) : 0, spHave = c.ffSpells || {}, spTot = Object.values(spHave).reduce((a, b) => a + num(b), 0);
  const spHtml = SP && R ? `<h3>Choose your spells</h3><p class="hint">${esc(SP.note || '')} You may take ${spN} spell${spN===1?'':'s'}; ${spN - spTot} left to choose.</p><div class="spellpick">${SP.list.map(([k, d]) => { const n = num(spHave[k]); return `<div class="crow"><span class="ck">${esc(k)}</span><span class="cv"><b>${n}</b> <button data-a="sgspx" data-v="${esc(k)}"${n?'':' disabled'} aria-label="One fewer ${esc(k)}">−</button> <button data-a="sgsp" data-v="${esc(k)}"${spTot < spN ? '' : ' disabled'} aria-label="One more ${esc(k)}">+</button><br><small class="hint">${esc(d)}</small></span></div>`; }).join('')}</div>` : '';
  const ready = R && (!needPot || POT[c.ffPot]) && (!SP || spTot === spN);
  return `${nm}<p>${esc(bk.setupText || 'Roll your Skill, Stamina and Luck as the book\'s rules say: Skill is one die + 6, Stamina two dice + 12, Luck one die + 6.')}</p>${card0}${pg}
    ${R ? heroEval(c) : ''}<div class="acts"><button class="${R?'':'go big'}" data-a="sgroll">${R?'Roll again':'Roll your Skill, Stamina and Luck'}</button></div>
    ${kit}${pot}${spHtml}<p class="hint">${esc(bk.kitText || 'You start with a sword, leather armor, a backpack, a lantern and Provisions for ten meals.')}</p>
    ${R ? `<div class="acts"><button class="go big" data-a="sgstart"${ready?'':' disabled'}>${ready ? `Set out on ${esc(bk.title)}` : SP && spTot !== spN ? 'Choose your spells to set out' : 'Choose a potion to set out'}</button></div>` : ''}`;
}
function setupView(c, key){
  if(isFF(c)) return setupFF(c, key);
  const bk = B()[key], prev = bk.prev && B()[bk.prev], done = c.done || {};
  const carried = prev && done[bk.prev]==='win';
  const fresh = !num(c.stI) || !c.sorRolled;
  const sRows = `<div class="crow"><span class="ck">Skill</span><span class="cv"><b>${num(c.sk)}</b> (Initial ${num(c.skI)})</span></div><div class="crow"><span class="ck">Stamina</span><span class="cv"><b>${num(c.st)}</b> (Initial ${num(c.stI)})</span></div><div class="crow"><span class="ck">Luck</span><span class="cv"><b>${num(c.lk)}</b> (Initial ${num(c.lkI)})</span></div>`, rest = `<div class="crow"><span class="ck">Gold</span><span class="cv">${num(c.gold)}</span></div><div class="crow"><span class="ck">Provisions</span><span class="cv">${num(c.prov)} meal${num(c.prov)===1?'':'s'}</span></div>${inv(c).length?`<div class="crow"><span class="ck">Carrying</span><span class="cv">${inv(c).map(esc).join(', ')}</span></div>`:''}`, stats = `<div class="gsum">${sRows}${rest}</div>`;
  if(carried && c.sorRolled) return `<p>${esc(c.name)} comes through ${esc(prev.title)} and goes on to <i>${esc(bk.title)}</i>, as ${wiz(c)?'a wizard':'a warrior'}. Everything carries over, and Libra will listen to you once again.</p>${stats}${wiz(c)?spellBook(c):''}<div class="acts"><button class="go big" data-a="sgstart">Begin ${esc(bk.title)}</button></div>`;
  const lock = c.sorRolled && c.sorKey===key && !fresh;
  const nm = `<div class="fld"><label for="sgname">Your hero's name</label><input id="sgname" data-f="name" data-t="s" value="${esc(c.name==='New hero'?'':c.name||'')}" placeholder="Name your hero"><button type="button" data-a="suname" style="justify-self:start">Random name</button></div>`;
  return `${nm}<p>${prev && !carried ? `You can start the campaign here with a new hero. ${esc(bk.title)} gives a hero who starts in this book the same rolls as Book 1.` : 'Choose the game you will play. A warrior fights with the sword; a wizard fights less well but has the spells of the Spell Book.'}</p>
    <div class="gopts"><button data-a="sgtype" data-v="war"${!wiz(c)?' class="on"':''}><span>Warrior (the simple game)<small class="gknow">Skill is one die + 6. No spells.</small></span></button><button data-a="sgtype" data-v="wiz"${wiz(c)?' class="on"':''}><span>Wizard (the advanced game)<small class="gknow">Skill is one die + 4. Spells from the Spell Book.</small></span></button></div>
    ${c.sorRolled ? heroEval(c) + `<div class="gsum">${rest}</div>` : ''}<div class="acts"><button class="${c.sorRolled?'':'go big'}" data-a="sgroll">${c.sorRolled?'Roll again':'Roll your Skill, Stamina and Luck'}</button></div>
    <p class="hint">Skill: one die + ${wiz(c)?4:6}. Stamina: two dice + 12. Luck: one die + 6. You start with a sword, a backpack, 20 Gold Pieces and Provisions for two meals.</p>
    ${wiz(c)?spellBook(c):''}${c.sorRolled?`<div class="acts"><button class="go big" data-a="sgstart">Set out on ${esc(bk.title)}</button></div>`:''}`;
}
/* things you may use whenever the book allows: a potion of Blimberry juice, and any the book adds */
const USE = {'Blimberry Juice':{st:3, fight:false, x:'You drink the Blimberry juice'}};
const useOf = (c, it) => { const bk = book(c) || {}; const U = Object.assign({}, USE, bk.use||{}); for(const k in U) if(nk(k)===nk(it)) return U[k].if && !U[k].if(c) ? null : U[k]; return null; };
function carry(c){
  const w = wpn(c), ws = c.sorWs || [], busy = !c.g || c.g.over || needsDice(c, c.g.q[0]);
  const wl = w => `${esc(w.n)}${w.atk?` <small>${w.atk>0?'+':''}${w.atk} Attack Strength</small>`:''}${w.dmg&&w.dmg!==2?` <small>wounds for ${w.dmg}</small>`:''}${w.blunt?` <small>blunted −${w.blunt}</small>`:''}`;
  return `<div class="carry"><h3>Carrying</h3><div class="crow"><span class="ck">Weapon</span><span class="cv">${w ? wl(w) : (book(c)||{}).bareLabel || 'none <small>(−4 to your Attack Strength until you find one)</small>'}</span></div>
    ${ws.length?`<div class="crow"><span class="ck">Spare</span><span class="cv"><ul class="items">${ws.map((x,i)=>`<li><span>${wl(x)}</span>${c.g && !c.g.fight && !busy ? `<button data-a="sgwield" data-v="${i}">Fight with this</button>` : ''}</li>`).join('')}</ul></span></div>`:''}
    ${F(c).chain==='used' && c.g && !c.g.over && !c.g.fight && !busy ? `<div class="acts">${diceBtn('sgchainfree', F(c).chainT1 ? 'The chain\'s catch: Test your Luck again' : 'Look for the catch on the Magical Chain: Test your Luck (twice in all)', 2, null, 'Lucky both times and it is free to use again')}</div>` : ''}
    <div class="crow"><span class="ck">Items</span><span class="cv">${inv(c).length ? `<ul class="items">${inv(c).map((x,i)=>{ const u = c.g && !c.g.over && useOf(c, x); const ok = u && !busy && (u.fight!==false || !c.g.fight); return `<li><span>${esc(x)}</span>${ok?`<button data-a="sguse" data-v="${i}">Use</button>`:''}</li>`; }).join('')}</ul>` : 'nothing yet'}</span></div>`;
}
function card(c){
  const key = c.g ? c.g.book : keyFor(c), bk = B()[key]; if(!bk) return '';
  const map = api.mapView ? api.mapView(c, key) : '';
  if(!c.g) return `<section class="pn guide"><h2>Guided play</h2>${api.cover?api.cover(key):''}${setupView(c, key)}${map}</section>`;
  const g = c.g, ss = g.sec==='start' ? 'Before you begin' : 'Section '+esc(String(g.sec).replace(/[a-z]+$/, ''));
  const libra = libraUsed(c) ? 'used' : 'ready';
  return `<section class="pn guide"><div class="ghd"><h2>${ss}</h2><span class="ghl">${Object.keys(((c.maps||{})[g.book]||{n:{}}).n).length>1?'<button class="link" data-a="gtomap">Map</button>':''}${api.pdfOpen && api.pdfOpen()?'':'<button class="link" data-a="gpage">Show your book</button>'}</span></div>
  ${g.sec==='start' && api.cover ? api.cover(key) : ''}<div class="gstep">${stepView(c)}</div>${api.lastRoll?api.lastRoll():''}
  ${g.log.length?`<ol class="grecent">${g.log.slice(0,3).map(l=>`<li>${esc(l)}</li>`).join('')}</ol>`:''}
  <details class="grename"><summary>Rename ${esc(c.name||'your hero')}</summary><div class="fld"><label for="sgname2">Your hero's name</label><input id="sgname2" data-f="name" data-t="s" value="${esc(c.name==='New hero'?'':c.name||'')}" placeholder="Name your hero"><button type="button" data-a="suname" style="justify-self:start">Random name</button></div></details><div class="gstats"><span>Skill <b>${num(c.sk)}</b>/${num(c.skI)}</span><span>Stamina <b>${num(c.st)}</b>/${num(c.stI)}</span><span>Luck <b>${num(c.lk)}</b>/${num(c.lkI)}</span><span>Gold <b>${num(c.gold)}</b></span><span>Provisions <b>${num(c.prov)}</b></span>${isFF(c) ? '' : `<span>${wiz(c)?'Wizard':'Warrior'}</span><span>Libra ${libra}</span>`}</div>
  ${g.over || isFF(c) ? '' : libraPanel(c)}${isFF(c) ? eatPanel(c) : ''}
  ${carry(c)}${isFF(c) ? potionPanel(c) : ''}${(bk.statusLines?bk.statusLines(c):[]).map(([k,v])=>`<div class="crow"><span class="ck">${esc(k)}</span><span class="cv">${esc(v)}</span></div>`).join('')}</div>
  ${g.over && wiz(c) ? spellBook(c) : ''}
  ${map}
  ${rulingsPanel(c)}
  <details class="glog"><summary>What happened (${g.log.length})</summary><ol>${g.log.slice().reverse().map(l=>`<li>${esc(l)}</li>`).join('')}</ol></details></section>`;
}

/* ---------- actions ---------- */
function rollHero(c){ if(isFF(c)) return rollFF(c); c.skI = d6() + (wiz(c) ? 4 : 6); c.stI = sum(roll(2)) + 12; c.lkI = d6() + 6; c.sk = c.skI; c.st = c.stI; c.lk = c.lkI; c.gold = 20; c.prov = 2; c.inv = []; c.sf = {}; c.libra = {}; c.done = {}; c.maps = c.maps || {}; c.sorRolled = true; c.sorWpn = 'Sword';
  rec(`Rolled ${c.name}: Skill ${c.sk}, Stamina ${c.st}, Luck ${c.lk}`, [], 6, 0); }
function ffKit(c, bk){ bk = bk || B()[keyFor(c)] || {}; c.gold = num(bk.gold0); c.prov = bk.prov0!=null ? bk.prov0 : 10; c.inv = (bk.kit || ['Leather Armor', 'Backpack', 'Lantern']).slice(); c.sf = {}; c.done = {}; c.maps = c.maps || {}; c.sorW = bk.w0===null ? null : Object.assign({}, W0); c.sorWs = []; c.ffPot = bk.potion===false ? '' : (c.ffPot || ''); c.ffSpells = {}; c.ffDoses = bk.potDoses || 2; c.sorRolled = true; c.sorKey = keyFor(c); }
function rollFF(c){ c.skI = d6() + 6; c.stI = sum(roll(2)) + 12; c.lkI = d6() + 6; c.sk = c.skI; c.st = c.stI; c.lk = c.lkI; ffKit(c); c.ffPre = ''; { const bkr = B()[keyFor(c)]; if(bkr && bkr.onRoll) bkr.onRoll(c); }
  rec(`Rolled ${c.name}: Skill ${c.sk}, Stamina ${c.st}, Luck ${c.lk}`, [], 6, 0); }
function potionPanel(c){ const P = POT[c.ffPot]; if(!P) return ''; const n = num(c.ffDoses), busy = !c.g || c.g.over || needsDice(c, c.g.q[0]) || (c.g.fight && c.g.fight.pend);
  return `<div class="crow"><span class="ck">Potion</span><span class="cv">${esc(P[0])}: ${n} measure${n===1?'':'s'} left${n>0 && !busy ? ` <button data-a="sgpot">Drink a measure</button>` : ''}<br><small class="hint">${c.ffPot==='fortune' ? 'Adds 1 to your Initial Luck, then restores Luck to it.' : `Restores ${P[1]} to its Initial score.`} You may drink it at any time.</small></span></div>`; }
function eatPanel(c){ const bk = book(c); if(!bk || !bk.eatAny || !c.g || c.g.over || c.g.fight || needsDice(c, c.g.q[0]) || num(c.prov) <= 0) return '';
  return `<div class="acts"><button data-a="sgeatany">Eat a meal of Provisions (+${bk.eatAny} Stamina)</button></div>`; }
const Acts = {
  sgpot(c){ const P = POT[c.ffPot]; if(!P || num(c.ffDoses) <= 0 || (c.g && (c.g.over || needsDice(c, c.g.q[0])))) return; c.ffDoses = num(c.ffDoses) - 1;
    if(c.ffPot==='skill'){ c.sk = Math.max(num(c.sk), num(c.skI)); } else if(c.ffPot==='strength'){ c.st = Math.max(num(c.st), num(c.stI)); } else { c.lkI = num(c.lkI) + 1; c.lk = Math.max(num(c.lk), c.lkI); }
    if(c.g) say(c, `You drink a measure of the ${P[0]}: ${P[1]} ${c.ffPot==='skill'?c.sk:c.ffPot==='strength'?c.st:c.lk}${c.ffPot==='fortune'?` (Initial ${c.lkI})`:''}.`); },
  sgsp(c, v){ const bk = B()[keyFor(c)]; if(c.g || !bk || !bk.spellPick || !bk.spellPick.list.some(([k]) => k===v)) return; const h = c.ffSpells = c.ffSpells || {}; const t = Object.values(h).reduce((a, b) => a + num(b), 0); if(t >= num(bk.spellPick.count(c))) return; h[v] = num(h[v]) + 1; },
  sgspx(c, v){ if(c.g || !c.ffSpells || !num(c.ffSpells[v])) return; c.ffSpells[v] = num(c.ffSpells[v]) - 1; if(!c.ffSpells[v]) delete c.ffSpells[v]; },
  sgpotpick(c, v){ if(c.g || !POT[v]) return; { const bkp = B()[keyFor(c)]; if(bkp && bkp.potion===false) return; } c.ffPot = v; },
  sgpregen(c, i){ const bk = B()[keyFor(c)]; const h = bk && (bk.pregens||[])[num(i)]; if(!h || c.g) return; c.name = h.n; c.skI = c.sk = h.sk; c.stI = c.st = h.st; c.lkI = c.lk = h.lk; ffKit(c, bk); c.ffPre = h.n; },
  sgkeepcard(c){ if(c.g || !num(c.skI)) return; ffKit(c); c.sk = num(c.sk) || num(c.skI); c.st = num(c.st) || num(c.stI); c.lk = num(c.lk) || num(c.lkI); },
  sgeatany(c){ const bk = book(c); if(!bk || !bk.eatAny || !c.g || c.g.fight || num(c.prov) <= 0) return; c.prov = num(c.prov) - 1; chg(c, 'st', bk.eatAny, {why:'a meal of Provisions'}); say(c, `You eat a meal. Provisions left: ${c.prov}.`); },
  sgtype(c, v){ c.mage = v==='wiz'; if(c.sorRolled && !c.g){ rollHero(c); } },
  sgroll(c){ rollHero(c); c.sorKey = keyFor(c); },
  sgstart(c){ const k = keyFor(c); if(!k) return; if(!c.sorRolled) rollHero(c); if(isFF(c) && B()[k].potion!==false && !POT[c.ffPot]) return; { const SP = B()[k].spellPick; if(SP && Object.values(c.ffSpells || {}).reduce((a, b) => a + num(b), 0) !== num(SP.count(c))) return; } start(c, k); },
  sgdice(c){ const st = c.g.q[0]; if(!st) return; if(st.t==='fn'){ st.go = true; c.g.q.shift(); const r = book(c).fn[st.f](c, st, H); if(Array.isArray(r)){ markWait(r); c.g.q.unshift(...r); } return run(c); } st.go = true; run(c); },
  sgchoose(c, i){ const st = c.g.q[0]; const o = st && st.t==='choose' && st.o[num(i)]; if(!o || (o[2] && !test(c, o[2]))) return; c.g.q.shift(); c.g.q.unshift(...o[1]); run(c); },
  sgany(c, i){ const st = c.g.q[0]; if(!st || (st.t!=='choose' && st.t!=='goto') || !book(c).anyOpts) return; const o = book(c).anyOpts(c)[num(i)]; if(!o) return; c.g.q.unshift(...o[1]); run(c); },  /* the step stays under it: "Never mind" comes back to it */
  sgtremble(c){ const st = c.g.q[0]; if(!st || st.t!=='choose' || !F(c).trembling || st._tr!=null) return; const r = roll(1); st._tr = r[0]; rec('The trembling disease: which spell?', r, 6, 0, r[0]===6 ? 'free choice' : 'spell ' + r[0]); say(c, r[0]===6 ? 'A 6: you may choose any spell.' : `A ${r[0]}: only the spell in place ${r[0]} will come to you.`); },
  sgcast(c, i){ const st = c.g.q[0]; const o = st && st.t==='choose' && (st.sp||[])[num(i)]; if(!o || !(wiz(c) || (o[0]==='VIK' && F(c).vik))) return; if(F(c).trembling && wiz(c) && (st._tr==null || (st._tr<6 && num(i)!==st._tr-1))) return; const k = o[0], sp = SPELLS[k];
    c.g.q.shift(); F(c)._lastSpell = k;
    say(c, `You cast ${k}.`);
    c.g.q.unshift({t:'goto', to:String(o[1])}); run(c); },
  sgeat(c, v){ const st = c.g.q[0]; if(!st || st.t!=='eat') return; c.g.q.shift(); if((v==='1' || v==='2') && num(c.prov) > 0 && !F(c).noEat){ c.prov = num(c.prov) - 1; if(F(c).rotApple){ delete F(c).rotApple; dropItem(c, 'Rosy-red Apple'); if(num(c.prov) > 0){ c.prov = num(c.prov) - 1; say(c, 'The rotten apple has spoiled a meal of your Provisions.'); } } let n = F(c).ate && st.n2!=null ? st.n2 : st.n; if(v==='2' && has(c, 'Bomba')){ dropItem(c, 'Bomba'); n *= 2; } chg(c, 'st', n, {why:v==='2' ? 'a meal with the Bomba' : 'a meal'}); F(c).ate = true; if(st.flag) F(c)[st.flag] = true; c.g.q.unshift(...(st.y||[])); } else c.g.q.unshift(...(st.no||[])); run(c); },
  sgrule(c, k, w){ const r = ((book(c)||{}).rulings||[]).find(x => x.k===k); if(!r || !['a','b'].includes(w)) return; c.sf = c.sf || {}; c.sf.rul = c.sf.rul || {}; if(rulOf(c, k)===w) return; c.sf.rul[k] = w; say(c, 'Ruling changed: ' + (w==='a' ? r.a : r.b) + '.'); },
  sgpeek(c){ const st = c.g.q[0]; if(!st || st.t!=='peek') return; c.g.q.shift(); say(c, 'You close the Spell Book.'); run(c); },
  sgnum(c){ const st = c.g.q[0]; if(!st || st.t!=='num') return; const el = typeof document!=='undefined' && document.getElementById('sgnum'); const raw = el ? el.value : c._num, v = num(raw); if(raw==='' || raw==null || v < num(st.min) || (st.max && v > st.max)) return; c.g.q.shift(); F(c)[st.k] = v; if(st.goto){ return enter(c, String(v + num(st.add))); } run(c); },
  sgloseskip(c){ const st = c.g.q[0]; if(!st || st.t!=='lose' || loseOpts(c, st).length) return; c.g.q.shift(); run(c); },
  sglose(c, v){ const st = c.g.q[0]; if(!st || st.t!=='lose') return; if(v==='$gold'){ say(c, `You lose your gold (${num(c.gold)}).`); c.gold = 0; } else if(v==='$prov'){ say(c, `You lose your Provisions.`); c.prov = 0; } else if(v==='$prov1'){ say(c, 'You lose one meal of Provisions.'); c.prov = Math.max(0, num(c.prov) - 1); } else if(v==='$gold1'){ c.gold = Math.max(0, num(c.gold) - 1); say(c, `You give up a Gold Piece (${num(c.gold)} left).`); } else if(!dropItem(c, v)) return;
    st.done = num(st.done) + 1; if(st.done >= num(st.n||1) || !loseOpts(c, st).length){ c.g.q.shift(); } run(c); },
  sggoto(c){ const st = c.g && c.g.q[0]; if(!st || (st.t!=='goto' && st.t!=='call')) return; st.go = true; run(c); },
  sgfight(c, v){ fightRound(c, v); },
  sgluck(c){ fightLuck(c); },
  sgpend(c){ pendRoll(c); },
  sgpendskip(c){ const st = fSt(c), f = c.g.fight; if(!st || !f || !f.pend || !f.pend.skip) return; const p = f.pend, nx = book(c).fn[p.fn](c, st, f, 'skip', {say, chg, F, hurt}); f.pend = null; if(nx==='dead'){ c.g.fight = null; return finish(c, 'dead'); } nextPend(c, st, f); },
  sgpre(c){ preRoll(c); },
  sgmid(c, i){ const st = fSt(c), f = c.g.fight; if(!st || !f || !st.key || !wiz(c)) return; const o = (st.midSp||[])[num(i)]; if(!o) return; F(c)._mid = F(c)._mid || {}; F(c)._mid[st.key] = {foes:f.foes.map(x => x.st), champs:(f.champs||[]).map(x => x.st), allies:(f.allies||[]).map(x => x.st), rnd:f.rnd}; c.g.fight = null; c.g.q.shift(); F(c)._lastSpell = o[0]; say(c, `In the middle of the fight you cast ${o[0]}.`); c.g.q.unshift({t:'goto', to:String(o[1])}); run(c); },
  sgcake(c){ const st = c.g.q[0]; if(!st || st.t!=='luck' || !(num(F(c).cake) > 0)) return; st.cake = true; st.go = true; run(c); },
  sgkeep(c, v){ const f = c.g.fight; if(!f || !f.held) return; const h = f.held; f.held = null; const yr = h.yr.slice(); if(v!=='k'){ const i = num(v); yr[i] = d6(); rec('Gauntlet of Weaponry: you roll the die again', [yr[i]], 6, 0); say(c, `The gauntlet: you roll that die again: ${yr[i]}.`); } fightRound(c, h.pick, yr); },
  sgchain(c){ const st = fSt(c), f = c.g.fight; if(!f || F(c).chain!=='ready') return; const x = alive(f)[0]; if(!x || x.st > 3) return; F(c).chain = 'used'; say(c, `The chain locks itself round ${x.n}: you finish it off without fear.`); x.st = 0; after(c); },
  sgdart(c){ const f = c.g.fight; if(!f || f.rnd || !(num(F(c).darts) > 0)) return; const x = alive(f)[0]; if(!x) return; F(c).darts = num(F(c).darts) - 1; const r = roll(2), t = sum(r), ok = t < num(c.sk); rec('Exploding dart', r, 6, 0, ok ? 'hit' : 'miss'); if(ok){ x.st -= 2; say(c, `The dart hits ${x.n} and explodes: −2, Stamina ${Math.max(0,x.st)}.`); } else say(c, 'The dart explodes harmlessly on the floor.'); if(!num(F(c).darts)) dropItem(c, 'Exploding Darts'); after(c); },
  sgchainfree(c){ if(F(c).chain!=='used' || !c.g || c.g.fight || c.g.over) return; const a = roll(2), m = luckMod(c), ta = sum(a)+m, ok = ta <= num(c.lk); if(!(F(c).talisman && !ok)) c.lk = Math.max(0, num(c.lk)-1); const first = !F(c).chainT1; rec(`Test your Luck for the chain's catch (${first ? 'first' : 'second'} of two)`, a, 6, m, ok ? 'Lucky' : 'Unlucky');
    if(!ok){ delete F(c).chainT1; say(c, `${ta}: Unlucky. You cannot find the catch. Luck ${c.lk}.`); return; }
    if(first){ F(c).chainT1 = true; say(c, `${ta}: Lucky. Test your Luck once more. Luck ${c.lk}.`); return; }
    delete F(c).chainT1; F(c).chain = 'ready'; say(c, `${ta}: Lucky twice: you find the catch. The chain is ready again.`); },
  sgwield(c, i){ const ws = c.sorWs || [], x = ws[num(i)]; if(!x || !c.g || c.g.fight) return; ws.splice(num(i), 1); const w = wpn(c); if(w) ws.push(w); c.sorW = x; say(c, `You take up the ${x.n}.`); },
  sguse(c, i){ const it = inv(c)[num(i)], u = it && useOf(c, it); if(!u || !c.g || c.g.over || (u.fight===false && c.g.fight)) return; inv(c).splice(num(i), 1); say(c, `${u.x || 'You use the '+it}.`); if(u.st) chg(c, 'st', u.st); if(u.sk) chg(c, 'sk', u.sk); if(u.lk) chg(c, 'lk', u.lk); if(u.keep) inv(c).push(u.keep); if(u.fn) u.fn(c, H); },
  sgfact(c, i){ const st = fSt(c), f = c.g.fight; if(!st || !f || f.pend) return; const a = (book(c).fightActs ? book(c).fightActs(c, st, f) : [])[num(i)]; if(!a) return; const r = a.noRoll ? [] : roll(a.n || 2); if(!a.noRoll) rec(a.label, r, 6, 0); const res = a.run(c, f, r, {say, chg, F, hurt, d6, roll, rec, dropItem, has}); if(Array.isArray(res)) return endFight(c, res); if(res==='dead'){ c.g.fight = null; return finish(c, 'dead'); } after(c); },
  sgspare(c){ fightSpare(c); },
  sgflee(c){ fightEscape(c); },
  sglibra(c, v){ if(!c.g || c.g.over || libraUsed(c)) return; useLibra(c);
    if(v==='cure'){ cure(c); say(c, 'Libra lifts your curses and diseases.'); }
    else { c.sk = Math.max(num(c.sk), num(c.skI)); c.st = Math.max(num(c.st), num(c.stI)); c.lk = Math.max(num(c.lk), num(c.lkI)); say(c, `Libra restores you: Skill ${c.sk}, Stamina ${c.st}, Luck ${c.lk}.`); } },
  sgnext(c){ const bk = book(c); if(!bk || !bk.next || !B()[bk.next]) return; const nb = B()[bk.next]; c.book = nb.title; c.g = null; c.path = []; },
  sgrewind(c, i){ if(!c.g || !c.g.over) return; snapBack(c, i); },
  sgagain(c){ c.ffPot = ''; c.sorRolled = false; c.g = null; c.done = {}; c.libra = {}; c.sf = {}; c.inv = []; },
  sgquit(c){ c.g = null; }
};
for(const k of Object.keys(Acts)){ const f = Acts[k]; Acts[k] = function(c, ...r){ const x = f.call(this, c, ...r); try{ nearMark(c); }catch(e){} return x; }; }
return {card, A:Acts, keyFor, SPELLS, start, enter, run, test, needsDice, diceLabel, fightRound, fightLuck, fightEscape, stepView,
  label:c => ({l:c.g ? c.g.sec : '', n:'', wm:false}),
  pageFor:(c, np) => { const key = c.g ? c.g.book : keyFor(c), bk = B()[key]; if(!bk || !bk.pdfPage) return 1; return bk.pdfPage(c.g ? c.g.sec : 'start', np); }};
};
