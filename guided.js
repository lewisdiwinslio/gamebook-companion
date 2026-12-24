/* Guided play engine: runs a book's section map (books/*.js) for a hero.
   Exposes window.GUIDED(api) -> {card, A}. */
/* Dice drawn in the shape of their number of sides: d4 triangle, d6 cube, d8 diamond, d10 and d100 kite, d12 pentagon, d20 icosahedron. */
window.polyDie = function(v, s, cls){
  s = +s || 6; const t = String(v==null ? 'd'+s : v), fs = t.length >= 4 ? 22 : t.length === 3 ? 28 : t.length === 2 ? 34 : 40;
  const P = a => a.map(p => p.join(',')).join(' ');
  let face, lines = '', ty = 52;
  if(s <= 4){ face = [[50,6],[96,88],[4,88]]; ty = 64; }
  else if(s === 6){ return `<svg class="die poly${cls?' '+cls:''}" viewBox="0 0 100 100" role="img" aria-label="${t}"><rect x="4" y="4" width="92" height="92" rx="22" class="ds"/><rect x="4" y="4" width="92" height="84" rx="22" class="db"/><text x="50" y="46" class="dt" style="font-size:${fs}px">${t}</text></svg>`; }
  else if(s === 8){ face = [[50,4],[95,50],[50,96],[5,50]]; lines = '<path d="M5 50 H95" class="dl"/>'; ty = 33; }
  else if(s === 10 || s === 100){ face = [[50,4],[94,42],[50,96],[6,42]]; lines = '<path d="M6 42 L50 58 L94 42 M50 58 V96" class="dl"/>'; ty = 44; }
  else if(s === 12){ face = [[50,4],[95,37],[78,93],[22,93],[5,37]]; lines = '<polygon points="50,24 74,42 65,72 35,72 26,42" class="dl"/>'; ty = 54; }
  else if(s === 20){ face = [[50,3],[92,27],[92,73],[50,97],[8,73],[8,27]]; lines = '<path d="M50 3 L50 22 M92 27 L74 66 M8 27 L26 66 M50 97 L50 80 M26 66 L74 66 L50 22 Z M8 73 L26 66 M92 73 L74 66 M50 22 L8 27 M50 22 L92 27 M26 66 L50 97 M74 66 L50 97" class="dl"/><polygon points="50,22 74,66 26,66" class="db" style="stroke:var(--ds);stroke-width:2.5;stroke-linejoin:round"/>'; ty = 51; }
  else { return `<svg class="die poly${cls?' '+cls:''}" viewBox="0 0 100 100" role="img" aria-label="${t}"><circle cx="50" cy="52" r="45" class="ds"/><circle cx="50" cy="48" r="45" class="db"/><text x="50" y="49" class="dt" style="font-size:${fs}px">${t}</text></svg>`; }
  const fs2 = (s===8||s===20) ? Math.round(fs*0.72) : s===12 ? Math.round(fs*0.8) : fs;
  const sh = face.map(([x,y]) => [x, y+4]);
  return `<svg class="die poly${cls?' '+cls:''}" viewBox="0 0 100 104" role="img" aria-label="${t}"><polygon points="${P(sh)}" class="ds"/><polygon points="${P(face)}" class="db"/>${lines}<text x="50" y="${ty}" class="dt" style="font-size:${fs2}px">${t}</text></svg>`;
};
window.GUIDED = function(api){
const {esc, rnd, roll, sum, num, sg, rec, logF, ttAdds, save} = api;
const B = () => window.BOOKS || {};
const T = window.TTR;
const ATTRS = c => (T ? T.R(c).attrs : ['ST','IQ','LK','CON','DEX','CHR']).filter(k => k in (c.at||{}) || ['ST','IQ','LK','CON','DEX','CHR'].includes(k));
const book = c => c.g && B()[c.g.book];
const dirOf = l => { l = String(l||''); const c = (a, b) => new RegExp(`\\b${a}[- ]?${b}`, 'i');
  for(const [a,b,d] of [['north','east','NE'],['north','west','NW'],['south','east','SE'],['south','west','SW']]) if(c(a,b).test(l)) return d;
  if(/\bnorth/i.test(l)) return 'N'; if(/\bsouth/i.test(l)) return 'S'; if(/\beast/i.test(l)) return 'E'; if(/\bwest/i.test(l)) return 'W';
  if(/\bleft\b/i.test(l) && /(left (door|passage|path|tunnel|fork|branch|corridor|hand)|(turn|go|bear|keep|head)s? left|: left|^left)/i.test(l)) return 'W';
  if(/\bright\b/i.test(l) && /(right (door|passage|path|tunnel|fork|branch|corridor|hand)|(turn|go|bear|keep|head)s? right|: right|^right)/i.test(l)) return 'E';
  if(/\b(center|centre|middle) (door|passage|path|tunnel)|straight ahead|\b(walk|go|keep walking|head) (ahead|forward)\b/i.test(l)) return 'N';
  return ''; };
const norm = s => String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
const keyFor = c => { const b = B(), n = norm(c.book); if(!n) return null; const dlx = c.ed==='d'; let hit = null; for(const k in b){ const t = norm(b[k].title); if(t && (n===t || n.includes(t) || t.includes(n))){ if(!!b[k].deluxe===dlx) return k; if(!hit) hit = k; } } return hit; };
const bookFor = c => c.g ? book(c) : B()[keyFor(c)];
/* the hero's own map of each book: sections reached, how they connect, and what happened there */
const mapOf = (c, key) => { c.maps = c.maps || {}; return c.maps[key] = c.maps[key] || {n:{}, e:{}}; };
/* map marks: what happened at a place, drawn on the map (fights won, finds, close calls, deaths) */
function markK(c, k, sec){ const id = sec || (c.g && c.g.sec); if(!c.g || !id || id==='start') return; const M = mapOf(c, c.g.book), n = M.n[id] = M.n[id] || {v:0, notes:[]}; n.k = n.k || {}; n.k[k] = 1; }
function nearMark(c){ if(!c || !c.g || c.g.over) return; const mx = num(c.max && c.max.CON) || num(c.g.con0); const v = num(c.at && c.at.CON); if(mx > 0 && v > 0 && v <= Math.max(2, Math.floor(mx/4))) markK(c, 'near'); }
function mark(c, txt){ if(!c.g || !c.g.sec || c.g.sec==='start') return; const M = mapOf(c, c.g.book), n = M.n[c.g.sec] = M.n[c.g.sec] || {v:0, notes:[]}; if(!n.notes.includes(txt)){ n.notes.push(txt); n.notes = n.notes.slice(-5); } }
const clone = o => JSON.parse(JSON.stringify(o));
const d6 = () => rnd(6);
const parseDice = s => { const m = String(s).match(/^(\d*)d6([+-]\d+)?$/); if(!m) return {n:0, k:num(s)}; return {n:+(m[1]||1), k:num(m[2])}; };
const rollExpr = s => { const p = parseDice(s); const r = roll(p.n); return {r, t: sum(r)+p.k}; };
const daro = () => { const r=[]; let a=d6(), b=d6(); r.push(a,b); while(a===b){a=d6(); b=d6(); r.push(a,b);} return r; };
const say = (c, t) => { c.g.log.unshift(t); c.g.log = c.g.log.slice(0, 60); };
const armor = c => { const a = (num(c.arm && c.arm.h) + num(c.sh && c.sh.h)) * (c.g && c.g.mods.akArm ? 3 : 1) + num(c.g && c.g.mods.armor); return c.g && c.g.fight && c.g.mods.armHalf ? Math.floor(a/2) : a; };
const effST = c => num(c.at.ST);

/* ---------- money and items ---------- */
function addMoney(c, n, unit){
  if(unit==='sp') c.silver = num(c.silver)+n; else if(unit==='cp') c.copper = num(c.copper)+n; else c.gold = num(c.gold)+n;
}
function addItem(c, st){
  const it = {id: Math.random().toString(36).slice(2,8), gadget: !!st.gadget, name: st.name, value: num(st.value), use: st.use||'', uses: st.uses||1, note: st.note||'', curse: st.curse||'', charm: st.charm||'', w: st.w||0, heal: st.heal, wiz: st.wiz, wizN: st.wizN, k: st.k||'', wear: st.wear};
  if(st.weapon) it.weapon = st.weapon; if(st.dw) it.dw = true;
  c.g.items.push(it); mark(c, st.name); markK(c, 'find');
  say(c, `Found: ${st.name}${st.value?` (worth ${st.value} gp)`:''}.${st.note?' '+st.note:''}`);
}
const hasItem = (c, k) => c.g.items.some(i => i.curse===k || i.charm===k || (i.k===k && i.uses>0));

/* ---------- Naked Doom's own treasure generator ---------- */
const NDGEMS = [['Quartz',1],['Enamel',2],['Topaz',3],['Garnet',4],['Turquoise',5],['Amethyst',6],['Ivory',7],['Carnelian',8],['Opal',9],['Fire-opal',10],['Aquamarine',12],['Jade',14],['Serpentine',16],['Pearl',20],['Ruby',25],['Sapphire',30],['Diamond',40],['Emerald',50]];
const NDSIZE = [['very small',2],['small',10],['average',20],['large',50],['very large',100],['huge',500]];
function ndGem(c){ const a=d6(), b=d6(), g = NDGEMS[(a-1)*3 + Math.floor((b-1)/2)], z = NDSIZE[d6()-1]; addItem(c, {name:`${z[0]} ${g[0].toLowerCase()}`, value:g[1]*z[1]}); }
function ndMagic(c){ const r = d6(); rec('Magic treasure', [r], 6, 0);
  if(r===1){ addItem(c,{name:'Robes of Tuchmi K\'nott', value:0, k:'robes', note:'Magic armor: takes up to 200 hits a combat turn; useless if you are beaten three rounds in a row.'}); c.g.mods.armor = num(c.g.mods.armor) + 200; }
  if(r===2) addItem(c,{name:'Ring of fire', value:0, k:'firering', note:'In a fight you can throw a 100-hit fireball each round; in close combat you take 50 of it yourself.'});
  if(r===3) addItem(c,{name:'Anti-magic belt (20th level)', value:0, note:'No spell can affect the wearer, for or against. Warriors only.'});
  if(r===4){ addItem(c,{name:'The dagger "Drainer"', value:0, note:'Foes lose all their combat adds while you use it.'}); c.wpn = {n:'Drainer', d:2, a:0, magic:true}; c.g.mods.drainer = true; }
  if(r===5){ c.g.items.push({id:'funny', name:'Funny-once gem', value:0, note:'If you die you wake in the Temple of Peace, once.'}); c.g.flags.funny = true; say(c, 'Found: a funny-once gem. If you are killed, you come back to life once.'); }
  if(r===6){ const o = d6(); if(o%2){ c.g.flags.invisible = true; say(c, 'You sniff the magic powder and become truly invisible (your gear does not).'); } else { const b = num(c.at.IQ); c.at.IQ = b*2; say(c, `You sniff the magic powder: IQ ${b} → ${c.at.IQ}.`); } } }
function ndTreasure(c, magic){ const r = d6()+d6(); rec('Treasure', [], 6, r);
  if(r===2 || r===12){ if(magic) return ndMagic(c); say(c, 'Nothing magical here.'); }
  const k = d6(); if(k===1) return ndGem(c);
  let t = 0, x; do { x = roll(3); t += sum(x); } while(x[0]===x[1] && x[1]===x[2]);
  addMoney(c, t*10, k<=3 ? 'gp' : 'sp'); say(c, `Treasure: ${t*10} ${k<=3?'gold':'silver'} pieces.`); }

/* ---------- treasure generator (5th edition rules, magic left out) ---------- */
const GEMS = [['Quartz',1],['Enamel',2],['Topaz',3],['Garnet',4],['Turquoise',5],['Amethyst',6],['Ivory',7],['Carnelian',8],['Opal',9],['Fire-opal',10],['Aquamarine',11],['Jade',12],['Serpentine',13],['Pearl',14],['Ruby',15],['Sapphire',16],['Diamond',17],['Emerald',18]];
const SIZES = [['small',5],['average',10],['large',20],['larger',50],['huge',100]];
/* Deluxe T&T (section 17.1, page 219): Obsidian, Jade, Amethyst and Tiger-eye sit where the 5th edition had others */
const DGEMS = [['Quartz',1],['Obsidian',2],['Topaz',3],['Garnet',4],['Turquoise',5],['Jade',6],['Ivory',7],['Carnelian',8],['Opal',9],['Fire-opal',10],['Aquamarine',11],['Amethyst',12],['Tiger-eye',13],['Pearl',14],['Ruby',15],['Sapphire',16],['Diamond',17],['Emerald',18]];
const dlx = c => !!(c && c.g && book(c).deluxe);
function gem(c){ const a=d6(), b=d6(); const g = (dlx(c) ? DGEMS : GEMS)[(a-1)*3 + Math.floor((b-1)/2)]; return g; }
function jewel(c, size){
  if(dlx(c)){ /* Deluxe step three: one die for how many gems, one die for their size (6 is a jeweled item) */
    const n = size ? 1 : d6(); let s = size || d6();
    if(s<6){ const z = SIZES[s-1]; for(let i=0;i<n;i++){ const g = gem(c); addItem(c,{name:`${z[0]} ${g[0].toLowerCase()}`, value:g[1]*z[1]}); } if(c.g) c.g.lastJewel = 'gem'; return; }
    let zz; do { zz = d6(); } while(zz===6);
    const count = [5,4,3,2,1][zz-1]; let v = 0; const names = [];
    for(let i=0;i<count;i++){ const g = gem(c); v += g[1]*SIZES[zz-1][1]; names.push(g[0].toLowerCase()); }
    addItem(c,{name:`Jeweled item set with ${count} ${SIZES[zz-1][0]} gem${count>1?'s':''} (${names.join(', ')})`, value:v}); if(c.g) c.g.lastJewel = 'item'; return; }
  let s = size || d6();
  if(s<6){ const g=gem(c), z=SIZES[s-1]; addItem(c,{name:`${z[0]} ${g[0].toLowerCase()}`, value:g[1]*z[1]}); if(c.g) c.g.lastJewel = 'gem'; return; }
  let z; do { z = d6(); } while(z===6);
  const count = [5,4,3,2,1][z-1], kinds=['necklace','head-gear','bracelet','ring','belt','weapon'], sets=['leather','copper','bronze','iron','silver','gold'];
  let v=0, names=[]; for(let i=0;i<count;i++){ const g=gem(c); v+=g[1]*SIZES[z-1][1]; names.push(g[0].toLowerCase()); }
  let set = sets[d6()-1], kind = kinds[d6()-1]; if(kind==='weapon' && set==='leather') set='steel';
  addItem(c,{name:`Jeweled ${set} ${kind} (${count} ${SIZES[z-1][0]} gems)`, value:v, note:'Gem value only; the setting adds whatever your GM rules.'}); if(c.g) c.g.lastJewel = kind;
}
function treasure(c, magic){
  if(book(c).treasure==='nd') return ndTreasure(c, magic);
  const r = d6()+d6();
  if(r===2) return jewel(c);
  const n = rollExpr('3d6').t*10, kind = ['cp','sp','sp','sp','gp','gp'][d6()-1];
  addMoney(c, n, kind); say(c, `Treasure: ${n} ${kind==='gp'?'gold':kind==='sp'?'silver':'copper'} pieces.`);
  if(r===12) jewel(c);
}

/* ---------- sections ---------- */
function start(c, key){
  const bk = B()[key];
  c.g = {book:key, sec:null, q:[], log:[], rooms:{}, flags:{fighterMult:1}, once:{}, fight:null, items:[], mods:{}, over:null, plus10: c.p10===false ? false : !!bk.rules.plus10, trip:[], ap0:num(c.ap), gold0:num(c.gold), lion: !!(bk.rules.trips && c.tripKind==='lion'), monkey: !!(bk.rules.trips && bk.rules.monkey && c.tripKind==='monkey'), sits:[]};
  c.silver = num(c.silver); c.copper = num(c.copper); c.g.pathN = 0; c.g.st0 = num(c.at.ST);
  if(c.pregenItems && c.pregenItems.length) for(const it of c.pregenItems) c.g.items.push(Object.assign({id:Math.random().toString(36).slice(2,8), value:0, uses:1}, JSON.parse(JSON.stringify(it))));
  enter(c, bk.start);
}
/* saving rolls 'at your own level' (City of Terrors): lvl 'own' or 'own+2' becomes a number on entry */
function ownLv(c, o){ if(Array.isArray(o)){ for(const x of o) ownLv(c, x); return; } if(!o || typeof o!=='object') return;
  for(const k of Object.keys(o)){ const v = o[k]; if(k==='lvl' && typeof v==='string'){ const m = v.match(/^own([+-]\d+)?$/); if(m) o[k] = Math.max(1, T.lvl(c) + num(m[1])); } else if(v && typeof v==='object') ownLv(c, v); } }
function enter(c, id){
  const bk = book(c), sec = bk.S[id];
  if(typeof globalThis.__enterHook==='function') globalThis.__enterHook(id);
  if(!sec){ say(c, `Section ${id} is not in the map. Tell Claude about it.`); return; }
  if(id!=='start' && !sec.pass && num(c.at.CON) > 0) snapTake(c, id, `CON ${num(c.at.CON)}, ST ${num(c.at.ST)}, ${num(c.gold)} gp`);
  const from = c.g.sec;
  if(from && !(bk.S[from] && bk.S[from].pass)) c.g.prev = from;
  restoreWpn(c); c.g.sec = id; c.g.fight = null; c.g.cust = null;
  if(book(c).rules.disease && id!=='start' && (c.g.dis || num(c.g.leeches))){ disTick(c, false); if(checkDeath(c)) return; }
  if(sec.sit) { c.g.sits = c.g.sits || []; if(!c.g.sits.includes(sec.sit)) c.g.sits.push(sec.sit); c.g.sit = sec.sit; c.lastSit = c.lastSit || {}; c.lastSit[c.g.book] = sec.sit; }
  if(id!=='start' && /^\d+[A-Z]$/.test(id) && (c.g.trip||[]).some(t => t.left!=null)){ c.g.trip = c.g.trip.filter(t => { if(t.left==null) return true; if(t.left > 0){ t.left--; return true; } c.at[t.a] = num(c.at[t.a]) - t.d; say(c, `The effect wears off: ${t.a} is back to ${c.at[t.a]}.`); return false; }); }
  if(id!=='start'){ c.path.push(id); c.path = c.path.slice(-300); c.g.pathN = num(c.g.pathN)+1; }
  { const M = mapOf(c, c.g.book); if(!M.n[id]){ M.k = num(M.k)+1; M.n[id] = {v:0, notes:[], o:M.k}; } const n = M.n[id]; n.v++;
    if(from && from!==id){ const k = from+'>'+id; M.e[k] = (M.e[k]||0)+1; }
    M.p = M.p || {}; M.pe = M.pe || {}; M.pd = M.pd || {};
    const d = c.g.lastDir || ''; c.g.lastDir = ''; c.g.lastMove = false;
    let p = M.p[id];
    if(!p){ if(sec.r) p = 'r'+sec.r; else if(sec.exitPage || id==='start' || sec.sit) p = id; else if(from && M.p[from] && !d) p = M.p[from]; else p = id; M.p[id] = p; }
    if(from && M.p[from] && M.p[from] !== p){ const k = M.p[from]+'>'+p; M.pe[k] = (M.pe[k]||0)+1; if(d) M.pd[k] = d; } }
  let steps = clone(sec.s); ownLv(c, steps); if(bk.prep) bk.prep(c, steps, id);
  if(c.g.tmp && c.g.tmp.length && id!=='start'){ for(const t of c.g.tmp) t.left--; for(const t of c.g.tmp.filter(t=>t.left<=0)){ c.at[t.a] = num(c.at[t.a]) - t.v; say(c, `Your ${t.a} recovers (${t.v>0?'−':'+'}${Math.abs(t.v)}).`); } c.g.tmp = c.g.tmp.filter(t=>t.left>0); }
  if(bk.onEnter){ const pre = bk.onEnter(c, id); if(pre && pre.length) steps = pre.concat(steps); }
  if(bk.rules && bk.rules.wizEvery && id!=='start' && num(c.g.pathN) % bk.rules.wizEvery === 0 && c.at.WIZ!=null && c.max && num(c.at.WIZ) < num(c.max.WIZ)) c.at.WIZ = num(c.at.WIZ) + 1;
  if(bk.rules && bk.rules.wizRegen && id!=='start' && c.at.WIZ!=null && c.max && num(c.at.WIZ) < num(c.max.WIZ)) c.at.WIZ = num(c.at.WIZ) + 1;
  const backIn = sec.r && c.g.inRoom === id; c.g.inRoom = sec.in || (backIn ? id : null);
  if(sec.r && !backIn){
    if(c.g.rooms[sec.r]){ steps = [{t:'note', x:`You have been in room ${sec.r} before on this trip, so only a wandering monster can be here now.`}, {t:'wm'}, {t:'go', o: sec.rx || []}]; }
    else c.g.rooms[sec.r] = 1;
  }
  say(c, id==='start' ? (bk.startLine || `You begin ${bk.title}.`) : `Turn to ${bk.sectionLabel ? bk.sectionLabel(id) : id}.`);
  c.g.q = steps; run(c);
}
function finish(c, kind){
  const bk = book(c);
  if(kind==='dead' && bk.deathTo && c.g.sec!==bk.deathTo && !c.g.deathTo){ c.g.deathTo = true; c.g.q = []; c.g.fight = null; c.g.cust = null; enter(c, bk.deathTo); return; }
  c.g.over = kind; c.g.q = []; c.g.fight = null; c.g.cust = null;
  c.done = c.done || {}; c.done[c.g.book] = kind; if(c.g.book==='bc') c.bcDone = kind;
  const L = api.lib(), id = bk.id; L[id] = L[id] || {}; L[id].own = true;
  if(kind==='out'){
    let v = 0; for(const it of c.g.items){ v += num(it.value); } c.gold = num(c.gold)+v;
    for(const t of c.g.trip){ c.at[t.a] = num(c.at[t.a]) - t.d; }
    const R = bk.rules || {}; let bonus = 0;
    if(R.tripAP){ bonus = c.g.lion && c.g.lionDone ? R.tripAP.lion : c.g.monkey && R.tripAP.monkey ? R.tripAP.monkey * (c.g.sits||[]).length : R.tripAP.frog; }
    if(c.g.noBonus) bonus = 0;
    if(R.gadgetAP && !c.g.noBonus){ const g = c.g.items.filter(i => i.gadget).length + (c.g.gadgets||[]).length; if(g){ bonus += g * R.gadgetAP; say(c, `${g} device${g>1?'s':''} recovered: +${g*R.gadgetAP} AP.`); } }
    if(R.apForGold && !c.g.noBonus){ bonus += Math.max(0, num(c.gold) - num(c.g.gold0)); }
    if(bonus){ c.ap = num(c.ap) + bonus; }
    L[id].st = R.repeat ? (L[id].st==='done'?'done':'playing') : 'done';
    mark(c, 'got out from here');
    say(c, `You are out! ${v?`You sell your finds for ${v} gp. `:''}${bonus?`Bonus +${bonus} AP. `:''}Adventure points this trip: ${num(c.ap)-c.g.ap0}.`);
  } else {
    L[id].st = 'dead';
    mark(c, 'died here'); markK(c, 'dead');
    const why = {dead:'You have died.', stone:'You have been turned to stone.', jail:'You are taken away to prison: this hero is finished.', cheat:'The Dungeon Master vaporizes you for cheating.', lizard:'You have been turned into a lizard. That is the end of this hero.', pig:'You have been turned into a pig. That is the end of this hero.', fish:'You have been turned into a blind white fish. That is the end of this hero.', love:'Your soul has merged with the god of love. This hero is gone forever.', tiger:'You are now a saber-toothed cave tiger. As a human, this hero is finished.', away:'You have been sent out of this book. The app cannot follow you there, so this run ends here.', slave:'The shoggoth enslaves you to play the piccolo for it forever. This hero is finished.', stay:'You choose to stay below ground for good. This hero\'s adventuring days are over.', mirror:'You stay in the mirror world forever. This hero never wakes.', portrait:'Your life now lives in a portrait on Max\'s wall. This hero is finished.'}[kind] || 'Your adventure is over.';
    say(c, why);
  }
}
function hurt(c, n, ignoreArmor){
  const a = ignoreArmor ? 0 : armor(c); let h = Math.max(0, n - a); if(h && c.g && c.g.flags.rabies) h *= 3;
  c.at.CON = num(c.at.CON) - h;
  return h;
}
/* ---------- sewer diseases and leeches (Sewers of Oblivion) ---------- */
const DIS_N = {staph:'Staph (sores)', pneu:'Pneumonia', chol:'Cholera', dys:'Dysentery', hep:'Hepatitis (jaundice)', polio:'Polio', plague:'Bubonic plague (sores)', mal:'Malaria', yel:'Yellow fever (jaundice)', rabies:'Rabies', osteo:'Osteomyelitis'};
function addDisease(c, k){
  c.g.dis = c.g.dis || {}; if(c.g.dis[k]){ say(c, `You already have ${DIS_N[k]}.`); return; }
  if((k==='chol' && c.g.dis.dys) || (k==='dys' && c.g.dis.chol)){ say(c, 'You cannot have cholera and dysentery at once.'); return; }
  c.g.dis[k] = {n:0, lvl:1}; c.g.disN = num(c.g.disN) + 1; c.g.flags.anyDis = true; say(c, `You have caught ${DIS_N[k]}.`); mark(c, DIS_N[k]);
  if(k==='staph' || k==='plague') c.g.flags.sores = true; if(k==='hep' || k==='yel') c.g.flags.jaundice = true;
  if(k==='polio'){ const r = d6(); rec('Polio', [r], 6, 0);
    if(r<=2){ c.at.DEX = Math.floor(num(c.at.DEX)*2/3); if(c.at.SPD!=null) c.at.SPD = Math.floor(num(c.at.SPD)*9/10); say(c, `Polio in a leg: DEX ${c.at.DEX}${c.at.SPD!=null?', SPD '+c.at.SPD:''}.`); }
    else if(r<=4){ c.at.DEX = Math.floor(num(c.at.DEX)/2); c.g.flags.oneArm = true; say(c, `Polio in an arm: DEX ${c.at.DEX}, one one-handed weapon only.`); }
    else if(r===5){ const base = num(c.max.CON); c.max.CON = Math.floor(base/4); c.at.CON = Math.min(num(c.at.CON), c.max.CON); say(c, `Polio in the chest: CON ${c.at.CON} of ${c.max.CON}.`); }
    else { c.at.IQ = Math.floor(num(c.at.IQ)/4); c.at.DEX = Math.floor(num(c.at.DEX)/2); say(c, `Polio in the brain: IQ ${c.at.IQ}, DEX ${c.at.DEX}.`); if(num(c.at.IQ) < 1){ c.at.CON = 0; } } }
}
function disTick(c, inFight){
  const D = c.g.dis || {}; let lost = false;
  const attack = (k, h) => { c.at.CON = num(c.at.CON) - h; D[k].n = 0; say(c, `An attack of ${DIS_N[k]}: ${h} CON. CON ${c.at.CON}.`); lost = true; };
  for(const k of ['chol','dys','plague','yel']) if(D[k]){ D[k].n++; if(d6()+d6() <= D[k].n) attack(k, d6()); }
  for(const k of ['hep','mal']) if(D[k]){ D[k].n++; if(d6()+d6()+d6() <= D[k].n) attack(k, d6()); }
  if(!inFight && D.rabies){ D.rabies.n++; if(D.rabies.n % 3 === 0){ const m = margin(c, D.rabies.lvl, 'CON'); D.rabies.lvl++; if(!m.ok){ c.at.CON = num(c.at.CON) - m.miss; say(c, `Rabies cramps: ${m.miss} CON. CON ${c.at.CON}.`); } } }
  if(!inFight && D.staph && num(c.at.CON) < num(c.max.CON)/4){ const r = d6(); if(r===1 || r===6){ const h = d6(); c.at.CON = num(c.at.CON) - h; c.at.CHR = num(c.at.CHR) - h; say(c, `Your sores flare: ${h} off CON and CHR.`); } }
  if(!inFight && num(c.g.leeches) > 0){ if(d6() <= num(c.g.leeches)){ c.at.CON = num(c.at.CON) - 1; say(c, `The leeches (${c.g.leeches}) draw blood: 1 CON. CON ${c.at.CON}.`); } }
  return lost;
}
function drownSR(c, f, extra){
  const face = Math.ceil((num(c.arm && c.arm.h) + num(c.sh && c.sh.h)) / (T.R(c).warArmor===2 && isType(c,'warrior') && !isType(c,'wiz') ? 2 : 1));
  const dlx = book(c).rules.drownDeluxe;
  let lvl = (dlx ? (face <= 0 ? 1 : face <= 6 ? 3 : face <= 12 ? 5 : 7) : Math.ceil(face/2)) + (c.g.dis && c.g.dis.pneu ? 1 : 0) + num(extra);
  if(lvl <= 0) return true;
  const m = margin(c, lvl, 'CON'); if(m.ok) return true;
  if(dlx) m.miss = 10;
  c.at.CON = num(c.at.CON) - m.miss; c.g.flags.water = true; say(c, `You swallow water: ${m.miss} off your CON. CON ${c.at.CON}.`); return false;
}
function checkDeath(c){ { const f = c.g && c.g.fight; if(f && f.lowDeath!=null && !c.g.over && (num(c.at.CON) <= 0 || (f.venomDEX && num(c.at.DEX) <= 0))){ if(num(c.at.CON) > f.lowDeath){ say(c, 'You fall, paralysed and left for dead, but you are still alive.'); const to = f.lowTo; c.g.fight = null; c.g.q = []; enter(c, to); return true; } } }
  if(num(c.at.CON) <= 0 && !c.g.over){ const R = book(c).rules||{};
  if(c.g.flags.revive){ c.g.flags.revive = false; c.g.items = c.g.items.filter(i=>i.k!=='revive'); c.at.CON = num(c.max.CON); say(c, 'You die... and come back to life where you fell, your CON restored.'); return false; }
  if(c.g.flags.funny){ c.g.flags.funny = false; c.g.items = c.g.items.filter(i=>i.id!=='funny'); say(c, 'Death is funny, once: you wake unharmed in the Temple of Peace in Khazan, without this trip\'s adventure points. Your CHR drops to 7.'); c.at.CON = num(c.max.CON); c.at.CHR = 7; c.ap = num(c.g.ap0); c.g.noBonus = true; c.g.fight = null; finish(c, 'out'); return true; }
  if(c.g.fight && c.g.fight.grow){ api.shared(c.g.fight.grow).push(num(c.max.CON)); api.saveShared(); }
  if(c.g.fight && c.g.fight.onDeath){ const to = c.g.fight.onDeath; c.g.fight = null; enter(c, to); return true; }
  if(c.g.flags.shogSR && c.g.fight && /shoggoth/i.test(c.g.fight.name)){ finish(c, 'slave'); return true; } if(R.rescue && c.g.sec!==R.rescue){ c.g.fight = null; enter(c, R.rescue); return true; } finish(c,'dead'); return true; } return false; }

/* run automatic steps until one needs the player */
/* ---------- manual dice: every roll waits for the player to tap the dice, unless they turned on "Roll for me" ---------- */
const diceCount = s => { const m = String(s||'').match(/^(\d*)d6/); return m ? (+(m[1]||1)) : 2; };
function needsDice(c, st){
  normLv(c, st);
  if(!st || st.go) return false;
  switch(st.t){
    case 'vqFall': return !!c.g.flags.vqFum;
    case 'cabbages': return !!st.d;
    case 'trChance': return st.tr < 6;
    case 'jewels': case 'treasures': case 'spellDmg': case 'foeHits': return true;
    case 'rmTr': case 'rmTrap': case 'rmSnakes': case 'rmShards': case 'rmShard1':
    case 'vqCharms': if(st.t==='vqCharms' && c.g.flags.chRolled && st.n==null) return false;
    case 'vqPotion': case 'vqGem': case 'vqWM': case 'vqClimb': case 'vqVotes': case 'vqD6SR':
    case 'aoMarginSR': case 'aoSRLv': case 'aoBribe': case 'aoSRvs': case 'aoBolts': case 'aoKitCost':
    case 'elSRby': case 'elSRseq': case 'elTorture': case 'elRats': case 'el47': case 'el56': case 'elTreb': case 'el196':
    case 'aoStrike': case 'aoLvlDice': case 'aoPct': case 'aoVolley': case 'aoCon3': case 'aoStew': case 'aoSRFlag': case 'aoFall': case 'aoSRs': case 'aoCakes': case 'aoLimit': case 'aoPerSR': case 'aoTr10': return true;
    case 'aoSpellHit': return st.spell!=='TTYF';
    case 'randPage': case 'massacre': case 'holes': case 'srTimes': case 'climbSeq': case 'recover': case 'apDice': case 'srCount': case 'srMargin': case 'dbl': case 'guardGroups': case 'setRoll': case 'mosq': case 'whirl': case 'dodgeRun': case 'srN': case 'srN2': case 'throwKill': case 'akFoe': case 'akMissile': case 'akWeapon': case 'akMercy': case 'akFoeAll': case 'akExchange': case 'contest': case 'srFlagLv': case 'foeHit': case 'srLv': case 'srMiss': case 'copyTop': case 'tgems': case 'lightning': return true;
    case 'disease': return !(st.k && !st.chance && !st.ltFlag);
    case 'leechesOn': return !st.n;
    case 'akSpeed': return c.at.SPD==null || c.at.SPD==='';
    case 'akHurt': return typeof st.n === 'string';
    case 'akWizHit': return !st.iq && !!st.n;
    case 'missHits': return num(c.g.flags[st.k]) > 0;
    case 'marginDice': return num(c.g.flags.margin) > 0;
    case 'srx': case 'srAll': case 'srTot': case 'srUntil': case 'grab': case 'srRace': case 'wishRoll': case 'wizAP': case 'wpnRoll': case 'treasure': case 'gems': case 'statRoll': return true;
    case 'down': return typeof st.d === 'string';
    case 'hits': return typeof st.n === 'string';
    case 'money': return !!st.d;
    case 'guardFight': return !st.nFlag;
    case 'spd': return c.at.SPD==null || c.at.SPD==='';
  }
  return false;
}
function diceLabel(c, st){
  const an0 = a => ({ST:'Strength',IQ:'Intelligence',LK:'Luck',CON:'Constitution',DEX:'Dexterity',CHR:'Charisma',SPD:'Speed',WIZ:'Wizardry',MDEX:'Dexterity (your aim)'})[a] || a;
  const an = a => { a = String(a||''); if(/^[A-Z]+\+[A-Z]+\/2$/.test(a)) return `the average of ${a.replace('/2','').split('+').join(' and ')}`; if(a.includes('~')){ const [ts, fb] = a.split('~'), have = ts.split('/').filter(k => c.tal && num(c.tal[k]) > 0); return have.length ? `your ${have[0]} talent` : an0(fb); } return an0(a); };
  switch(st.t){
    case 'sr': case 'srx': return [`Level ${st.lvl||1} saving roll on ${an(st.attr||'LK')}`, 2];
    case 'srAll': { const k = st.keys ? st.keys[st.made.length + st.missed.length] : (st.attrs || [...new Set([...ATTRS(c), 'SPD'])]).filter(a => c.at[a]!=null && c.at[a]!=='')[0]; const n = st.keys ? st.made.length + st.missed.length + 1 : 1, tot = st.keys ? st.keys.length : (st.attrs || [...new Set([...ATTRS(c), 'SPD'])]).filter(a => c.at[a]!=null && c.at[a]!=='').length; return [`Level 1 saving roll ${n} of ${tot}: ${k}${st.keys && st.made.length+st.missed.length ? ` (made so far: ${st.made.join(', ')||'none'})` : ''}`, 2]; }
    case 'wpnRoll': return ['Roll a die to see which weapon is here', 1];
    case 'treasure': return [st.n>1 ? `Roll for treasure (${st.n} times)` : 'Roll for treasure', 2];
    case 'gems': return [`Roll for ${st.n} gems`, 2];
    case 'statRoll': return [`Roll ${st.d} ${st.sub ? 'to see how much '+an(st.a)+' you lose' : 'to add to '+an(st.a)}`, diceCount(st.d)];
    case 'down': return [`Roll ${st.d} to see how far below zero your Constitution falls`, diceCount(st.d)];
    case 'rmShards': return ['Roll 2 dice for the shards, and 100 dice of gold for each', 2];
    case 'rmShard1': return ['Roll 100 dice for what your diamond shard is worth', 6];
    case 'rmTr': return rmNeedLabel(st);
    case 'rmTrap': return [`L${st.lvl} saving roll on Luck for the trap`, 2];
    case 'rmSnakes': return [`Through the grass: L${st.lvl} saving roll on Luck (${num(st.i)+1} of 3)`, 2];
    case 'vqCharms': return st.n==null ? ['Roll a die: how many magical items are left in your pack', 1] : st.pend ? [st.pend==='pouch' ? 'Roll 2 dice for the Pouch of Gems\' charges' : 'Roll a die for its charges', st.pend==='pouch' ? 2 : 1] : [`Roll a die: which charm (${num(st.i)+1} of ${st.n})`, 1];
    case 'vqPotion': return ['Drink: 2 dice (doubles add and roll again) onto your CON', 2];
    case 'vqGem': return st.g==null ? ['Say "gimmeejool": roll a die for the gem', 1] : [`Roll ${[3,3,2,2,4,10][st.g-1]} dice for its value`, [3,3,2,2,4,10][st.g-1]];
    case 'vqWM': return ['Roll on the Wandering Monster Table', 1];
    case 'vqFall': return ['A fumble: roll a die for the concussion (IQ lost)', 1];
    case 'vqClimb': return [`L${num(c.g.flags.dots14)} saving roll on ${st.second ? 'Dexterity' : 'Strength'}`, 2];
    case 'vqVotes': return [`Yeti ${num(st.L)||1} of 7: L${num(st.L)||1} saving roll on ${an(st.attr||'CHR')}`, 2];
    case 'vqD6SR': return st.L==null ? ['Roll a die for the level of the saving roll', 1] : [`L${st.L} saving roll on ${an(st.attr)}`, 2];
    case 'aoMarginSR': return [`L${st.lvl} saving roll on ${an(st.attr)}`, 2];
    case 'aoSRLv': return [`L${Math.max(1, num(st.base) - T.lvl(c))} saving roll on ${an(st.attr)}`, 2];
    case 'aoBribe': return [`L${Math.max(1, 10 - Math.floor(num(c.g.flags[st.k])/100))} saving roll on Luck for the bribe`, 2];
    case 'aoSRvs': return [`Saving roll on ${an(st.attr)}`, 2];
    case 'aoBolts': return [`Crossbow bolt ${num(st.i)+1} of ${num(c.g.flags[st.k])}: ${st.dice||3} dice`, st.dice||3];
    case 'aoKitCost': return ['Roll for the starter kit\'s cost', Math.max(1, num(c.g.flags.miss217))];
    case 'elSRby': return [`L${st.lvl} saving roll on ${an(st.attr)}`, 2];
    case 'elSRseq': return [`Saving roll ${num(st.i)+1} of ${st.n} on ${an(st.attr)}, level ${st.L||st.lvl}`, 2];
    case 'elTorture': return [`Torture: level ${st.L||Math.max(1,T.lvl(c))} saving roll on Constitution (missed ${num(st.miss)} of 3)`, 2];
    case 'elRats': return [`L${Math.max(1,num(c.g.flags.ratLv))} saving roll on Dexterity to escape your bonds`, 2];
    case 'el47': return [`L2 saving roll on Luck for thousand ${st.i||1} of 4`, 2];
    case 'el56': return ['Roll 2 dice on the table in paragraph 105', 2];
    case 'elTreb': return st.shots==null ? ['Roll 2 dice for the turns you have', 2] : [`Fireball ${num(st.i)+1} of ${st.shots}: 6 dice`, 6];
    case 'el196': return [st.left==null ? 'L3 saving roll on Luck' : `L3 saving roll on Luck (${st.left} left)`, 2];
    case 'aoVolley': return st.pend ? [`The arrow hits: roll its damage (${st.dice})`, num(String(st.dice).split('d')[0])||1] : [`Arrow ${num(st.i)+1} of ${st.n}: level ${st.lvl} saving roll on ${an(st.attr)} to dodge it`, 2];
    case 'aoCon3': if(st.i==null && num(c.at.CON) >= num(c.max && c.max.CON)) return ['You are unhurt: set off back to Mytholdarr', 0]; return [`Wounded on the way back: level 3 saving roll ${num(st.i)+1} of 3 on Constitution`, 2];
    case 'aoStew': return ['Roll 2 dice for Strength and 3 for Constitution', 5];
    case 'aoSRFlag': return [`L${Math.max(1,num(c.g.flags[st.k]))} saving roll on ${an(st.attr)}`, 2];
    case 'aoFall': return [`L${st.lvl} saving roll on Constitution for the fall`, 2];
    case 'aoSRs': return [`Saving roll ${num(st.i)+1} of ${st.n}: level ${st.lvl} on ${an(st.attr)}`, 2];
    case 'aoCakes': return [`Cake ${num(st.i)+1} of ${Math.max(1,num(c.g.flags.cakes))}: roll for the attribute it shrinks`, 1];
    case 'aoLimit': return [`Saving roll at your own level on ${an(st.a[num(st.i)])}${st.a.length>1?` (${num(st.i)+1} of ${st.a.length})`:''}`, 2];
    case 'aoPerSR': return [`Body ${num(st.i)+1} of ${Math.max(1,num(c.g.flags[st.k]))}: level ${st.lvl} saving roll on ${an(st.attr)}`, 2];
    case 'aoTr10': return ['Roll on the treasure generator', 2];
    case 'aoStrike': return [st.label || `Strike with your ${(c.wpn && c.wpn.n) || 'bare hands'}`, Math.max(1, num(c.wpn && c.wpn.d) || 1)];
    case 'aoSpellHit': return [`Roll your ${SPELLS[st.spell] ? SPELLS[st.spell].n : 'spell'}'s damage`, Math.max(1, T.lvl(c))];
    case 'aoLvlDice': return [st.label || `Roll a die for each of your levels (${Math.min(st.max||999, Math.max(1, T.lvl(c)))})`, Math.min(st.max||999, Math.max(1, T.lvl(c)))];
    case 'aoPct': return [st.label || `Roll ${st.n||1} percentile ${(st.n||1)>1?'dice':'die'}`, st.n||1];
    case 'hits': return [`Roll ${st.n}${st.mul?' × '+st.mul:''} for the hits you take`, diceCount(st.n)];
    case 'money': return [`Roll ${st.taro?'three dice (triples add and roll over)':st.d}${st.mult>1?' × '+st.mult:''} for ${st.label||'the money'}`, st.taro?3:diceCount(st.d)];
    case 'guardFight': return ['Roll two dice to see how many guards join him', 2];
    case 'spd': return ['Roll three dice for your Speed', 3];
    case 'jewels': return ['Roll for the jewels', 2];
    case 'treasures': return ['Roll for treasure', 2];
    case 'spellDmg': return ['Roll your spell\'s damage', 2];
    case 'foeHits': return ['Roll your foe\'s attack', 2];
    case 'trChance': return [`Does it carry treasure? One die: ${st.tr} or less`, 1];
    case 'randPage': return ['Open the tome at a random page', 2];
    case 'massacre': return st.k==null ? ['One turn of slaughter: a die for how many you kill', 1] : ['End of the turn: a die for the alarm (a six brings it)', 1];
    case 'holes': return [st.list && st.list.length ? `Level 1 saving roll on Luck for ${esc(st.list[st.i].n)} (${st.i+1} of ${st.list.length})` : 'A level 1 saving roll on Luck for each thing you carry', 2];
    case 'srTimes': return [`Level ${st.lvl||1} saving roll ${num(st.i)+1} of ${st.n} on ${an(st.attr)}`, 2];
    case 'disease': return [st.k ? `Disease check: ${DIS_N[st.k]}${st.chance?` (1–${st.chance})`:''}` : 'Disease check: one die (if you kept the water out, only a 1 counts)', 1];
    case 'setRoll': return [`Roll ${st.d}${st.mul>1?' × '+st.mul:''} for ${st.label||'this'}`, diceCount(st.d)];
    case 'hitsPer': return ['', 0];
    case 'dodgeRun': return [`Attack ${num(st.i)+1} of ${num(c.g.flags[st.k])}: level ${st.lvl} saving roll on ${an(st.attr)}${num(st.miss)?' (one more miss and you are caught)':''}`, 2];
    case 'srN2': return [`Saving roll ${num(st.i)+1} of 2 on ${an(st.attr||'LK')}`, 2];
    case 'srN': return [`Level ${st.lvl} saving roll on ${an(st.attr)}, ${num(st.i)+1} of ${Math.max(1, num(c.g.flags[st.k]))}${num(st.i)?` (missed ${num(st.miss)} so far)`:''}`, 2];
    case 'throwKill': return [`Strike: ${st.dice} dice + ${st.adds} + your adds`, st.dice];
    case 'foeHit': return [`${st.name} strikes: ${st.dice} dice + ${st.adds}`, st.dice];
    case 'mosq': return ['A die for the clouds, a die to see if they bite', 2];
    case 'whirl': return ['Saving rolls against the whirlpool', 2];
    case 'srCount': { const i = num(st.i), x = st.rolls[i]; return [`Saving roll ${i+1} of ${st.rolls.length}: level ${x[0]} on ${an(x[1])}`, 2]; }
    case 'srMargin': return [`Level ${st.lvl} saving roll on ${an(st.attr)}`, 2];
    case 'akFoe': return [st.mr ? `Bring out the ${st.name}` : `Create ${st.single ? 'your foe' : 'your foes'}: roll ${st.name}'s attributes`, st.mr ? 1 : akDiceCount(st)];
    case 'akMissile': { const w = akMissileWpn(c), dn = w.stDice ? Math.max(1, num(c.at.ST)) : (hasItem(c,'silverArrows') && /bow/i.test(w.n||'') && !/crossbow|arbalest/i.test(w.n||'')) ? (book(c).arrowDice || 33) : Math.max(1,num(w.d)); return [`Your ${w.n}: ${dn} dice + ${num(w.a)+ttAdds(c)}`, dn]; }
    case 'akWeapon': return [st.label || (st.bare ? 'Strike with your bare hands: one die' : `Strike with your ${c.wpn.n}`), st.bare ? 1 : Math.max(1, num(c.wpn.d))];
    case 'akFoeAll': { const F = c.g.akf || {}; return [`${F.name || 'Your foe'} attacks: roll its dice`, 2]; }
    case 'akExchange': return [`A combat turn: your ${c.wpn.n} against ${(c.g.akf && c.g.akf.name) || 'your foe'}`, Math.max(1, num(c.wpn.d))];
    case 'contest': { const dc = x => x==='2dx' ? 2 : diceCount(x); return [`Who strikes first: you roll ${st.you==='2dx'?'two dice (doubles add and roll again)':st.you}, your foe rolls ${st.foe}`, dc(st.you)]; }
    case 'srFlagLv': return [`Level ${lvOf(c, 'f' + Math.max(1, num(c.g.flags[st.k])))} saving roll on ${an(st.attr||'LK')}`, 2];
    case 'akSpeed': return ['You have no Speed rating: roll three dice (triples roll again)', 3];
    case 'akHurt': return [`Roll ${st.n} for ${st.label ? st.label.toLowerCase() : 'the hits you take'}`, diceCount(st.n)];
    case 'akWizHit': return [`Roll ${st.n} for ${st.label || 'the spell'}`, diceCount(st.n)];
    case 'akMercy': return [`The crowd decides: one die, under ${num(c.g.flags.turns)} and you live`, 1];
    case 'srLv': return [`Level ${st.lvl} saving roll on ${an(st.attr||'LK')}: how far you make it by decides`, 2];
    case 'srMiss': return [`Level ${st.lvl} saving roll on ${an(st.attr||'LK')}${st.mul===0?'':': a miss costs the margin in hits'}`, 2];
    case 'copyTop': return ['Two dice for how many copies', 2];
    case 'tgems': return [`Roll for ${st.n} gem${st.n>1?'s':''}: two dice for the kind, one for the size`, 2];
    case 'lightning': return [`The gem fires ${Math.max(0, 10 - Math.floor((num(c.at.ST)+num(c.at.DEX))/10))} times: one die each`, Math.max(1, 10 - Math.floor((num(c.at.ST)+num(c.at.DEX))/10))];
    case 'dbl': return [st.label || 'Two dice: doubles?', 2];
    case 'guardGroups': return st.n==null ? ['Three dice: how many guards you must beat', 3] : [`One die: divide the ${st.n} guards into that many groups`, 1];
    case 'leechesOn': return ['One die for the leeches', 1];
    case 'apDice': return [`Roll ${st.d} for ${st.label||'adventure points'}`, diceCount(st.d)];
    case 'missHits': return [`One die for each arrow that hits (${num(c.g.flags[st.k])})`, Math.max(1, num(c.g.flags[st.k]))];
    case 'climbSeq': { const i = num(st.i), x = st.seq[i]; return [`Climb, roll ${i+1} of ${st.seq.length}: level ${x[0]} saving roll on ${an(x[1])}`, 2]; }
    case 'recover': return [`Day ${num(st.day)+1} of rest: one die, minus 2, is the CON you get back (aiming for ${Math.floor(num(c.max.CON)*(st.frac||0.5))})`, 1];
    case 'marginDice': return [`Roll ${num(c.g.flags.margin)} dice for the teeth`, num(c.g.flags.margin)];
    case 'srTot': return [`Level ${st.lvl||1} saving roll on ${an(st.attr)}: your total decides`, 2];
    case 'srUntil': return [`Saving roll ${num(st.n)+1} on ${an(st.attr)}: keep rolling until you make one`, 2];
    case 'grab': return [`Grab ${num(st.i)+1} of 3: two dice (doubles add and roll again) plus your ${an(st.attr)}${st.i?`; best so far ${st.best}`:''}`, 2];
    case 'srRace': return [`Saving roll on ${an(st.attrs[num(st.j)])} (${num(st.ok)} of ${st.need} made so far; each round of ${st.attrs.length} rolls costs ${st.spite} CON)`, 2];
    case 'wishRoll': return ['Roll for your wish: two dice plus Luck plus the coin', 2];
    case 'wizAP': return ['Wizardry saving roll at your level', 2];
    case 'cabbages': return [`Roll ${st.d} for cabbages`, diceCount(st.d)];
  }
  return ['Roll the dice', 2];
}
const IDLE = [[5,2],[3,6],[4,1],[6,3],[2,5],[1,4]];
const PIPS = {1:[[50,50]],2:[[29,29],[71,71]],3:[[28,28],[50,50],[72,72]],4:[[29,29],[71,29],[29,71],[71,71]],5:[[28,28],[72,28],[50,50],[28,72],[72,72]],6:[[30,26],[70,26],[30,50],[70,50],[30,74],[70,74]]};
const dieFace = v => `<svg class="die idle" viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="22" class="ds"/><rect x="4" y="4" width="92" height="84" rx="22" class="db"/>${PIPS[v].map(([x,y])=>`<circle cx="${x}" cy="${y-3}" r="8.5" class="pip"/>`).join('')}</svg>`;
function diceBtn(a, label, n, v, extra, sides){ const k = Math.max(1, n||2), show = Math.min(k, 12), seed = (label.length) % 6, faces = []; for(let i=0;i<show;i++) faces.push(sides && sides!==6 ? window.polyDie(null, sides, 'idle') : dieFace(IDLE[(seed+i)%6][i%2]));
  const what = sides ? `a ${sides}-sided die${extra?', '+extra:''}` : `${k} six-sided ${k===1?'die':'dice'}${extra?', '+extra:''}`;
  return `<button class="dicebtn" data-a="${a}"${v!=null?` data-v="${v}"`:''} data-n="${show}"${sides?` data-s="${sides}"`:''}><span class="dtray">${faces.join('')}${k>show?`<span class="dmore">+${k-show}</span>`:''}</span><span class="dlab">${label}</span><span class="dhint">Tap to roll ${what}</span></button>`; }
function yourDice(c){ let d = Math.max(1, num(c.wpn && c.wpn.d)) * (c.g.mods.diceMul||1) + (c.wpn && c.wpn.n!=='Bare hands' ? T.warDice(c) : 0); if(c.g.mods.flying) d += Math.max(1, num(c.wpn.d)); if(c.g.slip && c.g.fight && c.g.fight.turn >= 1) d = 1; return d; }

function run(c){
  let guard = 0;
  while(c.g.q.length && !c.g.over && guard++ < 200){
    const st = c.g.q[0];
    if(needsDice(c, st)) return;
    switch(st.t){
      case 'note': say(c, st.x); c.g.q.shift(); break;
      case 'goto': c.g.q.shift(); return enter(c, st.to);
      case 'coinRes': { c.g.q.shift(); return coinsResolve(c, st.cap, st.then); }
      case 'money': {
        c.g.q.shift(); let n = st.n;
        if(st.taro){ let r = roll(3), all = r.slice(); while(r[0]===r[1] && r[1]===r[2]){ r = roll(3); all.push(...r); } rec(st.label||'Money', all, 6, 0); n = sum(all) * (st.mult||1); }
        else if(st.d){ const x = rollExpr(st.d); rec(st.label||'Money', x.r, 6, x.t - sum(x.r)); n = x.t * (st.mult||1); }
        c.g.flags._lastMoney = n;
        addMoney(c, n, st.unit); markK(c, 'find'); mark(c, `${n} ${st.unit==='sp'?'sp':st.unit==='cp'?'cp':'gp'}`); say(c, `${st.label?st.label+': ':''}+${n} ${st.unit==='sp'?'silver':st.unit==='cp'?'copper':'gold'}.`); break; }
      case 'lose': { c.g.q.shift(); const n = Math.min(num(c.gold), st.k ? num(c.g.flags[st.k]) : st.n); c.gold = num(c.gold)-n; say(c, `You lose ${n} gp.`); break; }
      case 'snakeMate': { c.g.q.shift(); say(c,'Its mate comes looking for you!'); c.g.q.unshift({t:'fight', live:true}); const m = book(c).WM[6]; startFight(c,{name:'Second giant snake', foes:[makeFoe(c,boost(c,m.mr))], special:'snake', tr:m.tr, wm:true, win:[]}); return; }
      case 'slipRoll': c.g.q.shift(); c.g.slip = true; say(c,'Your slimy weapon slips from your grasp: bare hands from the second round, then a saving roll each round to recover it.'); break;
      case 'loseAll': c.g.q.shift(); if(st.goldOnly){ say(c, `All your gold is gone (${num(c.gold)} gp).`); c.gold=0; break; } say(c, `All your coins are gone (${num(c.gold)} gp).`); c.gold=0; c.silver=0; c.copper=0; break;
      case 'item': c.g.q.shift(); addItem(c, st); break;
      case 'tinSwap': { c.g.q.shift(); const w = c.wpn || {n:'Bare hands', d:1, a:0}; c.wpn = {n:'Tin '+w.n.replace(/^Tin /,''), d:num(w.d)||1, a:num(w.a), tin:[10,5,1], used:0}; say(c, `The Tin Trader takes your ${w.n} and hands you a tin copy: ${c.wpn.d} dice${c.wpn.a?' '+sg(c.wpn.a):''}. Three combat rounds: ten times its dice roll, then five times, then once. Then it is worthless.`); mark(c, c.wpn.n); break; }
      case 'hits': {
        c.g.q.shift(); let n = st.n, r = '';
        if(typeof n === 'string'){ const x = rollExpr(n); n = x.t * (st.mul||1); r = ` (rolled ${x.r.join('+')}${st.mul?' × '+st.mul:''})`; rec('Hits', x.r, 6, 0); }
        if(st.halfArmor && armor(c) > 0){ const k = Math.floor(n/2); say(c, `Your armor takes half: ${k}.`); n -= k; }
        if(st.sr && perk(c,'srCharm') && n > 0){ const ab = Math.min(20, n); n -= ab; say(c, `Your charm turns aside ${ab} of the hits from the missed roll.`); }
        c.g.flags.lastHits = n; const h = st.armor && !c.g.fight ? (()=>{ const k = Math.max(0, n - trapArmor(c)) * (c.g.flags.rabies ? 3 : 1); c.at.CON = num(c.at.CON) - k; return k; })() : hurt(c, n, !st.armor); say(c, `You take ${n} hits${r}${st.armor && n>h ? `, armor stops ${n-h}`:''}. CON ${c.at.CON}.`);
        if(st.or && num(c.at.CON) <= 0){ say(c, 'You were killed by a missed saving roll.'); c.g.q = [{t:'goto', to:st.or}]; break; }
        if(checkDeath(c)) return; break; }
      case 'stat': {
        c.g.q.shift(); const a = st.a, before = num(c.at[a]); let v = before;
        if(st.op==='half') v = Math.floor(before/2); if(st.op==='add') v = before + st.v; if(st.op==='set') v = st.v; if(st.op==='mul') v = Math.floor(before*st.v); if(st.op==='sub') v = before - st.v; if(st.op==='third') v = before - Math.floor(before/3); if(st.op==='subFlagHalf') v = before - Math.floor(num(c.g.flags[st.k])/2);
        if(a==='CON' && st.max){ c.max.CON = st.op==='set' ? st.v : st.op==='add' ? num(c.max.CON)+st.v : Math.max(1, Math.floor(num(c.max.CON)*(st.op==='half'?0.5:st.op==='mul'?st.v:1)) - (st.op==='sub'?st.v:0)); }
        c.at[a] = Math.max(0, v); if(st.trip || st.paras) c.g.trip.push({a, d: c.at[a]-before, tag:st.tag, ...(st.paras?{left:st.paras}:{})});
        if(!st.quiet) say(c, `${a} ${before} → ${c.at[a]}${st.perm?' (permanent)':st.paras?` (for the next ${st.paras} paragraphs)`:st.trip?' (until you leave)':''}.`); if(checkDeath(c)) return; if(num(c.at.ST)<=0 || num(c.at.IQ)<=0 && st.a==='IQ'){ return finish(c,'dead'); } break; }
      case 'ap': c.g.q.shift(); c.ap = num(c.ap)+st.n; say(c, `+${st.n} adventure points.`); break;
      case 'disease': { c.g.q.shift(); if(st.k){ if(st.chance || st.ltFlag){ const r = d6(); rec(`Disease check: ${DIS_N[st.k]}`, [r], 6, 0); if(st.ltFlag ? r >= num(c.g.flags[st.ltFlag]) : r > st.chance){ say(c, `Disease check ${r}: you escape ${DIS_N[st.k]}.`); break; } } addDisease(c, st.k); break; }
        const r = d6(), took = !!c.g.flags.water; rec('Disease check', [r], 6, 0); c.g.flags.water = false;
        if(!took && r !== 1){ say(c, `Disease check ${r}: nothing caught${took?'':' (you kept the water out)'}.`); break; }
        addDisease(c, ['staph','pneu','chol','dys','hep','polio'][r-1]); if(checkDeath(c)) return; break; }
      case 'setRoll': { c.g.q.shift(); const x = rollExpr(st.d); const v = x.t * (st.mul||1); c.g.flags[st.k] = v; rec(st.label||'Roll', x.r, 6, x.t - sum(x.r)); say(c, `${st.label||'Roll'}: ${v}.`); if(st.intoNext && c.g.q[0]) c.g.q[0][st.intoNext] = v; break; }
      case 'mosq': { c.g.q.shift(); const clouds = d6()+1, r = d6(); rec('Mosquitoes', [r], 6, 0); say(c, `${clouds} clouds of mosquitoes; you roll ${r}.`); if(r <= clouds){ const k = d6(); say(c, 'You are bitten.'); addDisease(c, k<=3 ? 'mal' : 'yel'); } else say(c, 'They miss you.'); break; }
      case 'whirl': { c.g.q.shift(); const rl = c.g.dis && c.g.dis.rabies ? num(c.g.dis.rabies.lvl) : 0, face = Math.ceil((num(c.arm && c.arm.h) + num(c.sh && c.sh.h))/2) + (c.g.dis && c.g.dis.pneu ? 1 : 0);
        const lvl = Math.max(face, rl) + 3; const m = margin(c, lvl, 'CON'); if(!m.ok){ c.at.CON = num(c.at.CON) - m.miss; c.g.flags.water = true; say(c, `The whirlpool drags you under: ${m.miss} CON.`); if(checkDeath(c)) return; }
        const ws = [c.wpn, ...c.g.items.filter(i=>i.weapon).map(i=>i.weapon)].filter(w=>w && w.n!=='Bare hands' && !/natural/i.test(w.n));
        for(const w of ws){ if(!savingRoll(c, Math.max(1, num(w.d)), 'LK')){ say(c, `You lose your ${w.n}.`); if(w===c.wpn) c.wpn = {n:'Bare hands', d:1, a:0}; else c.g.items = c.g.items.filter(i=>i.weapon!==w); } }
        const lost = c.g.items.filter(i=>num(i.value)>0); c.g.items = c.g.items.filter(i=>!num(i.value)); const gl = Math.max(0, num(c.gold) - num(c.g.gold0)); c.gold = num(c.gold) - gl; say(c, `Ignxx rebuilds the boat, but the treasure in it is gone${lost.length||gl?`: ${[...lost.map(i=>i.name), gl?gl+' gp':''].filter(Boolean).join(', ')}`:''}.`); c.g.q.unshift({t:'disease'}); break; }
      case 'downTo': { c.g.q.shift(); const b = num(c.at.CON); let v = st.set!=null ? st.set : Math.floor(b * st.pct); const after = v < 0 ? 10 : v + 1; c.at.CON = after; say(c, `You go down: CON ${v}. Ignxx pulls you out and patches you up: CON ${after}.`); c.g.q = [{t:'goto', to:'10E'}]; return run(c); }
      case 'cureDis': c.g.q.shift(); if(c.g.dis && Object.keys(c.g.dis).length) say(c, 'Your diseases are cured.'); c.g.dis = {}; c.g.flags.anyDis = false; c.g.flags.sores = false; c.g.flags.jaundice = false; break;
      case 'hitsPer': { c.g.q.shift(); const n = num(c.g.flags[st.k]); let tot = 0; for(let i=0;i<n;i++) tot += Math.max(0, st.per - (st.armor ? (c.g.fight ? armor(c) : trapArmor(c)) : 0)); c.at.CON = num(c.at.CON) - tot; say(c, `${n} hit${n===1?'':'s'}: you take ${tot}. CON ${c.at.CON}.`); if(checkDeath(c)) return; break; }
      case 'drown': c.g.q.shift(); drownSR(c, null); if(checkDeath(c)) return; break;
      case 'dodgeRun': { const n = num(c.g.flags[st.k]); st.i = num(st.i); st.miss = num(st.miss);
        if(!savingRoll(c, st.lvl, st.attr)){ st.miss++; if(st.miss===1){ c.at[st.attr] = num(c.at[st.attr]) - st.loss; say(c, `Attack ${st.i+1}: scorched. ${st.attr} −${st.loss}.`); } else { c.g.q.shift(); c.g.q.unshift(...st.fail); break; } } else say(c, `Attack ${st.i+1}: you dodge it.`);
        if(c.g.over) return; st.i++; if(st.i < n){ st.go = false; return; } c.g.q.shift(); c.g.q.unshift(...st.then); break; }
      case 'fanirfang': { c.g.q.shift(); const a = Math.max(0, 150 - 10*T.lvl(c)); const w = {n:'Fanirfang', d:9, a, magic:true, k:'fanirfang'}; if(isType(c,'wiz') && !isType(c,'warrior')){ addItem(c, {name:'Fanirfang (you cannot wield it)', value:0}); say(c, 'A wizard can carry Fanirfang but not wield it.'); } else { if(c.wpn && c.wpn.n!=='Bare hands') addItem(c, {name:c.wpn.n, value:0, weapon:c.wpn}); c.wpn = w; say(c, `Fanirfang: 9 dice + ${a}. Lose it and you lose 5% of your CON every hour until it is back.`); } mark(c, 'Fanirfang'); break; }
      case 'ratCount': { c.g.q.shift(); c.rats = num(c.rats) + num(c.g.flags[st.k]); if(c.rats >= 500){ c.rats -= 500; c.g.flags.rats500 = true; say(c, 'That was the five hundredth rat!'); } break; }
      case 'hitsFlag': { c.g.q.shift(); let n = num(c.g.flags[st.k]); if(st.dice){ const r = roll(n); rec('Grazing the wires', r, 6, 0); n = sum(r); } c.at.CON = num(c.at.CON) - n; say(c, `You take ${n}. CON ${c.at.CON}.`); if(checkDeath(c)) return; break; }
      case 'srN': { const n = Math.max(1, num(c.g.flags[st.k])); st.i = num(st.i); st.miss = num(st.miss);
        if(!savingRoll(c, st.lvl, st.attr)) st.miss++; if(c.g.over) return; st.i++; if(st.i < n){ st.go = false; return; }
        c.g.q.shift(); const miss = st.miss; c.g.flags[st.missFlag||'miss'] = miss; say(c, `You missed ${miss} of ${n}.`); c.g.q.unshift(...(miss===0 ? st.all : miss===n ? st.none : st.some)); break; }
      case 'throwKill': { c.g.q.shift(); if(st.sr && !savingRoll(c, st.sr[0], st.sr[1])){ say(c, 'You miss.'); if(st.fail){ c.g.q = [...st.fail]; return run(c); } break; } const r = roll(st.dice), t = sum(r) + num(st.adds) + (st.plusAdds !== false ? ttAdds(c) : 0); rec(`Strike at ${st.name}`, r, 6, t - sum(r)); if(t >= st.need){ say(c, `${t}: enough to finish ${st.name}.`); c.g.q = [...st.win]; return run(c); } say(c, `${t}: not enough.`); if(st.fail){ c.g.q = [...st.fail]; return run(c); } break; }
      case 'foeHit': { c.g.q.shift(); const r = roll(st.dice), t = sum(r) + num(st.adds); const ar = st.noDouble ? Math.floor(armor(c)/T.armMul(c)) : armor(c), h = Math.max(0, t - ar); c.at.CON = num(c.at.CON) - h; rec(`${st.name} strikes`, r, 6, num(st.adds)); say(c, `${st.name} strikes for ${t}: you take ${h}. CON ${c.at.CON}.`); if(checkDeath(c)) return; break; }
      case 'loseTrip': { c.g.q.shift(); const lost = c.g.items.filter(i=>num(i.value)>0); c.g.items = c.g.items.filter(i=>!num(i.value)); const gl = Math.max(0, num(c.gold) - num(c.g.gold0)); c.gold = num(c.gold) - gl; say(c, `You give up ${[...lost.map(i=>i.name), gl?gl+' gp':''].filter(Boolean).join(', ') || 'nothing'}.`); break; }
      case 'loseMargin': { c.g.q.shift(); const n = Math.min(num(c.gold), num(c.g.flags.margin) * st.mul); c.gold = num(c.gold) - n; say(c, `${n} gp goes overboard.`); break; }
      case 'srCount': { if(st.i==null){ st.i = 0; st.miss = 0; c.g.flags.lastMiss = 0; }
        { const [lvl, attr] = st.rolls[st.i]; const m = margin(c, lvl, attr); if(c.g.over) return; if(!m.ok){ st.miss++; c.g.flags.lastMiss = num(c.g.flags.lastMiss) + m.miss; } st.i++; if(st.i < st.rolls.length){ st.go = false; return; } }
        c.g.q.shift(); const miss = st.miss; c.g.flags[st.k||'miss'] = miss; const b = st.by && st.by[miss]; say(c, `You missed ${miss} of ${st.rolls.length}.`); if(b) c.g.q.unshift(...b); break; }
      case 'srMargin': { c.g.q.shift(); const x = srDo(c, st.lvl, st.attr), by = x.tot - x.need; c.g.flags.lastMiss = x.ok ? 0 : Math.max(1, x.need - x.tot); c.g.q.unshift(...(!x.ok ? st.fail : by >= st.big ? st.bigPass : st.pass)); break; }
      case 'dbl': { c.g.q.shift(); const r = [d6(), d6()]; rec(st.label || 'Two dice', r, 6, 0); if(r[0]===r[1]){ say(c, `Doubles (${r[0]} and ${r[1]})!`); c.g.q.unshift(...st.yes); } else { say(c, `${r[0]} and ${r[1]}: no doubles.`); c.g.q.unshift(...(st.no||[])); } break; }
      case 'fightLin': { c.g.q.shift(); const L = num(c.g.flags[st.k]); const con = st.con[0]*L + st.con[1], adds = st.adds[0]*L + st.adds[1]; c.g.flags.wwMin = L + 1; c.gold = Math.max(0, num(c.gold) - 1);
        say(c, `Level ${L}: CON ${con}, ${st.dice} dice + ${adds}. You pay 1 gp.`); c.g.q.unshift({t:'fight', name:`Wooden warrior (level ${L})`, con, dice:st.dice, adds, ap: st.ap[0]*L, win:st.win}); break; }
      case 'guardGroups': { if(st.n==null){ const r = roll(3); st.n = sum(r); rec('How many guards', r, 6, 0); say(c, `${st.n} guards stand between you and the wall.`); st.go = false; return; } c.g.q.shift(); const n = st.n, kr = d6(), k = kr, per = Math.floor(n/k), rem = n - per*k; rec('Guards in each group', [kr], 6, 0); say(c, `${n} guards, in ${k} groups of ${per}${rem?` (the last group has ${per+rem})`:''}.`); const fs = []; for(let i=0;i<k;i++){ const g = per + (i===k-1 ? rem : 0); if(g > 0) fs.push({t:'fight', name:`Guards (group ${i+1} of ${k})`, mr:st.mr, n:g}); } c.g.q.unshift(...fs, ...st.then); break; }
      case 'leechesOn': { c.g.q.shift(); const n = st.n ? st.n : d6(); c.g.leeches = num(c.g.leeches) + n; say(c, `${n} leeches fasten on you (${c.g.leeches} in all). Pull them off (2 CON each) or burn them with a torch.`); break; }
      case 'sewerStart': { c.g.q.shift(); c.g.held = num(c.gold); c.gold = 0; c.g.lvl0 = T.lvl(c); c.g.adds0 = ttAdds(c); say(c, `The muggers take your ${c.g.held} gp and magic; the City Guard will hold them for you.`); if(!isDagger(c.wpn) && !c.g.items.some(i=>i.weapon && isDagger(i.weapon))){ addItem(c, {name:'Dagger (2 dice)', value:0, weapon:{n:'Dagger', d:2, a:0, k:'dagger'}}); say(c, 'You still have your dagger.'); } break; }
      case 'sewerEnd': { c.g.q.shift(); const lv0 = num(c.g.lvl0)||1, a0 = num(c.g.adds0), dn = num(c.g.disN); const bonus = 1000 + (7 - lv0)*100 + (300 - a0)*10 + 100*dn;
        c.ap = num(c.ap) + bonus; say(c, `This adventure: 1000 + ${(7-lv0)*100} for your level + ${(300-a0)*10} for your adds + ${100*dn} for ${dn} disease${dn===1?'':'s'} = ${bonus} adventure points.`);
        if(c.g.held){ c.gold = num(c.gold) + c.g.held; say(c, `The City Guard returns your ${c.g.held} gp.`); c.g.held = 0; } break; }
      case 'pushLuck': { if(!st.go) return; break; }
      case 'wraithDice': { if(!st.go) return; break; }
      case 'conTo1': { c.g.q.shift(); const b = num(c.at.CON), lost = Math.max(0, b - 1); c.at.CON = Math.min(b, 1); say(c, `Your CON drops to 1 (${lost} damage).`); if(st.apx && lost){ c.ap = num(c.ap) + st.apx*lost; say(c, `+${st.apx*lost} adventure points.`); } break; }
      case 'moneyAttr': { c.g.q.shift(); const n = Math.floor(num(c.at[st.a]) * st.mul); addMoney(c, n, 'gp'); markK(c, 'find'); mark(c, `${n} gp`); say(c, `${st.label||'Treasure'}: ${n} gp.`); break; }
      case 'apDice': { c.g.q.shift(); const x = rollExpr(st.d), n = x.t*(st.mult||1); rec(st.label||'Adventure points', x.r, 6, 0); c.ap = num(c.ap)+n; if(st.k) c.g.flags[st.k] = x.t; say(c, `${st.label?st.label+': ':''}${x.t}${st.mult>1?' × '+st.mult:''} = +${n} adventure points.`); break; }
      case 'statFlag': { c.g.q.shift(); const n = num(c.g.flags[st.k]), b = num(c.at[st.a]); c.at[st.a] = b + n; if(st.a==='CON') c.max.CON = num(c.max.CON) + n; say(c, `${st.a} ${b} → ${c.at[st.a]}.`); break; }
      case 'wearNow': { c.g.q.shift(); const it = c.g.items.slice().reverse().find(i=>i.k===st.k && !i.worn); if(it) A.guse(c, it.id); break; }
      case 'flag': c.g.q.shift(); if(st.mul) c.g.flags[st.k] = num(c.g.flags[st.k]||1)*st.mul; else if('set' in st) c.g.flags[st.k]=st.set; else c.g.flags[st.k]=st.v; break;
      case 'weaponAdds': c.g.q.shift(); c.wpn.a = num(c.wpn.a)+st.n; say(c, `Your weapon loses an add: now ${c.wpn.d} dice ${sg(num(c.wpn.a))}.`); break;
      case 'loseArmor': c.g.q.shift(); if(c.arm && num(c.arm.h)){ say(c, `You leave your ${c.arm.n||'armor'} behind.`); } c.arm = {n:'None', h:0}; break;
      case 'buykit': c.g.q.shift(); if(num(c.gold)>=10){ c.gold -= 10; c.g.items.push({id:'kit', name:'Exploring kit', value:0, w:5}); say(c,'You buy the exploring kit for 10 gp.'); } else say(c,'You cannot afford the kit.'); break;
      case 'thiefCheck': c.g.q.shift(); break;
      case 'once': c.g.q.shift(); if(c.g.once[st.k]){ say(c,'You have already opened this.'); c.g.q.unshift(...st.none); } else { c.g.once[st.k]=1; c.g.q.unshift(...st.then); } break;
      case 'end': c.g.q.shift(); return finish(c, st.kind);
      case 'if': { c.g.q.shift(); const ok = [].concat(st.test).every(x => test(c, x)); c.g.q.unshift(...((ok ? st.pass : st.fail) || [])); break; }
      case 'spellIs': { c.g.q.shift(); const k = c.g.spell; c.g.q.unshift(...((st.map && st.map[k]) || st.else || [])); break; }
      case 'trip': { c.g.q.shift(); if(c.g.lion && num(c.g.sit) < 18){ return enter(c, (num(c.g.sit)+1)+'A'); } if(c.g.lion) c.g.lionDone = true;
        if(c.g.monkey){ c.g.q.unshift({t:'sit', monkey:true}); break; }
        return enter(c, '2A'); }
      case 'back': { c.g.q.shift(); return enter(c, c.g.prev || book(c).start); }
      case 'setFlag': c.g.q.shift(); c.g.flags[st.k] = st.v; break;
      case 'down': { c.g.q.shift(); const x = typeof st.d==='number' ? {t:st.d, r:[]} : rollExpr(st.d.replace(/^1d6/,'d6')); if(x.r && x.r.length) rec('How far below zero', x.r, 6, 0); c.at.CON = -Math.abs(x.t); say(c, `Your CON falls to ${c.at.CON}.`); return enter(c, book(c).rules.rescue || '2B'); }
      case 'treasure': c.g.q.shift(); for(let i=0;i<(st.n||1);i++) treasure(c, !!st.magic); break;
      case 'gems': c.g.q.shift(); for(let i=0;i<st.n;i++) ndGem(c); break;
      case 'strip': c.g.q.shift(); c.wpn = {n:'Bare hands', d:1, a:0}; c.arm = {n:'None', h:0}; c.sh = {n:'None', h:0}; c.g.stripGold = num(c.gold); c.gold = 0; c.silver = 0; c.copper = 0; say(c, 'You are stripped of everything you own.'); break;
      case 'spd': c.g.q.shift(); if(c.at.SPD==null || c.at.SPD===''){ const r = roll(3); c.at.SPD = sum(r); rec('Your Speed', r, 6, 0); say(c, `You roll your Speed: ${c.at.SPD}.`); } break;
      case 'setMod': c.g.q.shift(); c.g.mods[st.k] = st.v; break;
      case 'arena': c.g.q.shift(); if(st.on){ c.g.mods.diceMul = 2; c.g.arenaAdds = num(c.wpn.a); c.g.mods.adds = num(c.g.mods.adds) + c.g.arenaAdds; say(c, 'Your weapon is enchanted: double dice and adds in the arena.'); } else { c.g.mods.diceMul = 1; c.g.mods.adds = num(c.g.mods.adds) - num(c.g.arenaAdds); c.g.arenaAdds = 0; } break;
      case 'srAll': { if(!st.keys){ st.keys = (st.attrs || [...new Set([...ATTRS(c), 'SPD'])]).filter(a => c.at[a]!=null && c.at[a]!==''); st.made = []; st.missed = []; }
        { const a = st.keys[st.made.length + st.missed.length]; (savingRoll(c, 1, a) ? st.made : st.missed).push(a); if(c.g.over) return;
          if(st.made.length + st.missed.length < st.keys.length){ st.go = false; return; } }
        c.g.q.shift(); const made = st.made, missed = st.missed; say(c, `Saving rolls made: ${made.join(', ')||'none'}; missed: ${missed.join(', ')||'none'}.`);
        if(!missed.length && st.all){ c.g.q.unshift(...st.all); break; }
        if(!made.length && st.none){ c.g.q.unshift(...st.none); break; }
        for(const a of (st.add==='made' ? made : missed)){ c.at[a] = num(c.at[a]) + 10; } say(c, `+10 to ${(st.add==='made'?made:missed).join(', ')}.`); c.g.q.unshift(...st.some); break; }
      case 'pendWFlags': { c.g.q.shift(); const cats = ['sword','pole weapon','hafted weapon','dagger','spear','bow or projectile weapon'], k = num(c.g.flags.wcat)||1; c.g.pendW = {n:`The ${cats[k-1]} from your rulebook (number ${num(c.g.flags.wcount)} down the list)`, d:Math.max(1,num(c.g.flags.wd)), a:num(c.g.flags.wa)}; say(c, `The weapon here: ${c.g.pendW.n}, ${c.g.pendW.d} dice${c.g.pendW.a?' +'+c.g.pendW.a:''}.`); break; }
      case 'wpnRoll': { c.g.q.shift(); const r = d6(), w = st.tbl[r-1]; rec('Weapon', [r], 6, 0); c.g.pendW = {n:w[0], d:w[1], a:w[2]||0}; say(c, `The weapon here: ${w[0]} (${w[1]} dice${w[2]?' +'+w[2]:''}).`); break; }
      case 'takeW': c.g.q.shift(); if(c.g.pendW){ c.wpn = c.g.pendW; say(c, `You take the ${c.wpn.n}.`); } break;
      case 'guardFight': { const n = st.nFlag ? num(c.g.flags[st.nFlag]) : sum(roll(2)); if(!st.nFlag) say(c, `${n} more guards come.`);
        const foes = [{mr:st.leader.con, mr0:st.leader.con, fd:st.leader.dice, fa:st.leader.adds, ar:st.leader.ar||0}];
        for(let i=0;i<n;i++) foes.push({mr:st.other.con, mr0:st.other.con, fd:st.other.dice, fa:st.other.adds, ar:st.other.ar||0, at: st.waves ? 2 + Math.floor(i/2) : 0});
        c.g.q[0] = {t:'fight', live:true}; startFight(c, {name:st.name, foes, special:'', tr:0, wm:false, win:st.win, ap:st.ap, noRun:true}); return; }
      case 'share': { c.g.q.shift(); const n = num(c.g.flags[st.flag]) + (st.you && !test(c, st.you) ? 1 : 2), b = num(c.gold); c.gold = Math.floor(b / n); say(c, `You split your ${b} gp among ${n} of you: you keep ${c.gold}.`); break; }
      case 'setArmor': c.g.q.shift(); { const mm = st.raw ? 1 : T.armMul(c); c.arm = {n:st.n, h:st.h*mm}; if(st.sh) c.sh = {n:st.sh.n, h:st.sh.h*mm}; say(c, `You put on ${st.n} (takes ${c.arm.h} hits)${st.sh?` and a ${st.sh.n} (${c.sh.h})`:''}.`); } break;
      case 'hayFever': { c.g.q.shift(); const keys = ATTRS(c).filter(k => k!=='CON' && c.at[k]!=null); const k = keys.reduce((a,b)=>num(c.at[b])>num(c.at[a])?b:a, keys[0]); c.at[k] = num(c.at[k]) - 1; c.g.trip.push({a:k, d:-1}); c.g.hay = num(c.g.hay) + 1; say(c, `Hay fever: ${k} −1 for the rest of this adventure (taken from your highest attribute).`); break; }
      case 'restoreAll': { c.g.q.shift(); for(const t of c.g.trip){ c.at[t.a] = num(c.at[t.a]) - t.d; } c.g.trip = []; if(c.max) c.at.CON = num(c.max.CON); say(c, st.say || 'All your attributes are back to normal.'); break; }
      case 'cure': { c.g.q.shift(); c.g.flags.hayCured = true; for(const t of c.g.trip){ c.at[t.a] = num(c.at[t.a]) - t.d; } c.g.trip = []; if(c.max) c.at.CON = num(c.max.CON); say(c, 'You are fully restored.'); break; }
      case 'useItem': { c.g.q.shift(); const it = c.g.items.find(i=>i.k===st.k && i.uses>0); if(it){ it.uses--; if(it.uses<=0) c.g.items = c.g.items.filter(i=>i!==it); say(c, `You use the ${it.name}.`); } break; }
      case 'eatOr': { c.g.q.shift(); const it = c.g.items.find(i=>i.k===st.k && i.uses>0); if(it){ it.uses--; if(it.uses<=0) c.g.items = c.g.items.filter(i=>i!==it); say(c, `You eat a ${st.k}.`); } else { c.g.q.unshift({t:'hits', n:st.n||'1d6'}); } break; }
      case 'pay': c.g.q.shift(); if(st.free && hasItem(c, st.free)){ const it = c.g.items.find(i=>i.k===st.free); it.uses--; say(c, `The ${it.name} casts it for free.`); } else payCast(c, st.k); break;
      case 'cabbages': { c.g.q.shift(); let n = st.n; if(st.d){ const x = rollExpr(st.d); n = x.t; rec('Cabbages', x.r, 6, 0); } const it = c.g.items.find(i=>i.k==='cabbage'); if(it){ it.uses += n; it.name = `Cabbages`; } else c.g.items.push({id:'cab'+Math.random().toString(36).slice(2,6), name:'Cabbages', value:0, k:'cabbage', uses:n, note:'Food: eat one when hungry.'}); say(c, `You gather ${n} cabbages.`); break; }
      case 'swapCabbage': { c.g.q.shift(); const it = c.g.items.find(i=>i.k==='cabbage'); const n = it ? Math.min(it.uses, num(c.g.flags.swapN)) : 0; if(n){ it.uses -= n; if(it.uses<=0) c.g.items = c.g.items.filter(i=>i!==it); addItem(c, {name:`Darksmoke pearls ×${n}`, value:30*n}); say(c, `You swap ${n} cabbages for pearls.`); } else say(c, 'You swap nothing.'); break; }
      case 'srTot': { c.g.q.shift(); const x = srDo(c, st.lvl||1, st.attr); const tot = x.tot; const g = st.tbl.find(([lo,hi]) => tot>=lo && tot<=hi); say(c, `Your total is ${tot}.`); return enter(c, g ? g[2] : st.tbl[st.tbl.length-1][2]); }
      case 'srUntil': { st.n = num(st.n) + 1; const made = savingRoll(c, st.lvl||1, st.attr); if(c.g.over) return; if(!made && st.n < 20){ st.go = false; say(c, `Missed (try ${st.n}).`); return; } c.g.q.shift(); const n = st.n; c.at[st.lose] = num(c.at[st.lose]) - n; c.g.trip.push({a:st.lose, d:-n}); say(c, `It took ${n} ${n===1?'try':'tries'}: ${st.lose} −${n} for the rest of the adventure.`); break; }
      case 'learn': c.g.q.shift(); c.spells = c.spells || []; if(!c.spells.includes(st.k)){ c.spells.push(st.k); say(c, `You learn ${SPELLS[st.k] ? SPELLS[st.k].n : st.k}.`); } break;
      case 'dec': c.g.q.shift(); c.g.flags[st.k] = num(c.g.flags[st.k]) - 1; break;
      case 'grab': { st.i = num(st.i) + 1; { const r = daro(); const t = sum(r) + num(c.at[st.attr]); rec(`Grab ${st.i} of 3 (${st.attr})`, r, 6, num(c.at[st.attr])); st.best = Math.max(num(st.best), t); say(c, `Grab ${st.i}: ${t}.`); } if(st.i < 3){ st.go = false; return; } c.g.q.shift(); const best = st.best; const n = best >= 20 ? Math.floor((best-20)/5)+1 : 0; c.g.flags.grabN = n; say(c, `Best grab ${best}: you can take ${n} ${n===1?'item':'items'}.`); break; }
      case 'srRace': { st.j = num(st.j); { const at = st.attrs[st.j]; if(savingRoll(c, 1, at)) st.ok = num(st.ok) + 1; if(c.g.over) return; st.j++; }
        if(st.j < st.attrs.length && num(st.ok) < st.need){ st.go = false; return; }
        st.j = 0; c.at.CON = num(c.at.CON) - st.spite; say(c, `End of the round: ${num(st.ok)} of ${st.need} saving rolls made so far; you take ${st.spite} spite damage. CON ${c.at.CON}.`); if(checkDeath(c)) return;
        if(num(st.ok) >= st.need){ c.g.q.shift(); c.g.q.unshift(...st.win); break; } st.go = false; return; }
      case 'wishRoll': { c.g.q.shift(); const coin = num(c.g.flags.coin); c.gold = Math.max(0, num(c.gold) - coin); const r = daro(); const t = sum(r) + num(c.at.LK) + coin; rec('Wishing well', r, 6, num(c.at.LK)+coin); if(t >= 60 && !c.g.flags.wished){ c.at.LK = num(c.at.LK) + 1; say(c, `Wish: ${t}. Your Luck rises by 1.`); } else say(c, `Wish: ${t}${c.g.flags.wished?' (only the first wish counts)':''}. Nothing happens.`); c.g.flags.wished = true; break; }
      case 'wizAP': { c.g.q.shift(); const x = srDo(c, T.lvl(c), 'WIZ'); const n = x.tot * 10; c.ap = num(c.ap) + n; say(c, `+${n} adventure points.`); break; }
      case 'vorpal': c.g.q.shift(); c.g.preVorpal = c.wpn; c.wpn = {n:'Vorpal Blade', d:5, a:5, magic:true}; say(c, 'The watch becomes the Vorpal Blade: 5 dice +5.'); break;
      case 'restoreW': c.g.q.shift(); if(c.g.preVorpal){ c.wpn = c.g.preVorpal; c.g.preVorpal = null; say(c, 'The Vorpal Blade turns back into a watch.'); } break;
      case 'randPage': { c.g.q.shift(); const span = st.to - st.from + 1, n = st.from + (rnd(span) - 1); say(c, `You turn at random to page ${n}.`); return enter(c, n + (st.par||'F')); }
      case 'srLv': { c.g.q.shift(); const x = srDo(c, st.lvl||1, st.attr||'LK'); if(!x.ok){ c.g.q.unshift(...st.fail); break; } const over = Math.floor((x.tot - x.need)/5); let pick = st.tbl[0][1]; for(const [k, ss] of st.tbl) if(over >= k) pick = ss; if(over > 0) say(c, `You made it by ${over} level${over>1?'s':''} more.`); c.g.q.unshift(...pick); break; }
      case 'srMiss': { c.g.q.shift(); const x = srDo(c, st.lvl||1, st.attr||'LK'); if(x.ok){ c.g.q.unshift(...(st.pass||[])); break; } if(st.fumble && x.fumble){ c.g.q.unshift(...st.fumble); break; } const n = st.n!=null ? st.n : Math.max(1, x.need - x.tot); c.g.q.unshift({t:'hits', n, sr:true, or:st.or, armor:false}, ...(st.fail||[])); break; }
      case 'wp': { c.g.q.shift(); const W = book(c).WP; if(!c.g.wpDeck){ const d = W.map((_,i)=>i); for(let i=d.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); const t = d[i]; d[i] = d[j]; d[j] = t; } c.g.wpDeck = d; }
        c.g.q.unshift({t:'choose', q: st.q || 'You are at an intersection: a Wandering Person comes along.', o:[['Turn over the top card of the Wandering People', [{t:'wpDraw', mode:st.mode, win:st.win, lose:st.lose}]]]}); break; }
      case 'wpDraw': { c.g.q.shift(); const W = book(c).WP, i = c.g.wpDeck.shift(); c.g.wpDeck.push(i); const w = W[i]; say(c, `Wandering Person: ${w.name}.`); mark(c, w.name);
        let ss; if(st.mode==='fight'){ ss = [{t:'fight', name:w.name, foes:[Object.assign({}, w.foe, {con: num(w.foe.con) - num(st.ko)})], ap:w.foe.ap, win:st.win||[], lose:st.lose, koAt:st.koAt, note:st.note}]; }
        else ss = clone(w.s); ownLv(c, ss); c.g.q.unshift(...ss); break; }
      case 'tax10': { c.g.q.shift(); const g = Math.ceil(num(c.gold)*0.1); c.gold = num(c.gold) - g; let iv = 0; for(const it of c.g.items){ if(num(it.value) > 0 && !it.gadget){ const k = Math.ceil(num(it.value)*0.1); it.value = num(it.value) - k; iv += k; } } say(c, `You hand over 10%: ${g} gp${iv?` and ${iv} gp of the value of your treasure`:''}.`); break; }
      case 'sellAll': { c.g.q.shift(); let v = 0; const keep = []; for(const it of c.g.items){ if(num(it.value) > 0 && !it.weapon && !it.gadget){ v += Math.floor(num(it.value)*(st.rate||0.9)); } else keep.push(it); } c.g.items = keep; c.gold = num(c.gold) + v; say(c, v ? `You sell your treasure for ${v} gp.` : 'You have no treasure to sell.'); break; }
      case 'loseLoot': { c.g.q.shift(); const lost = num(c.gold); c.gold = 0; c.silver = 0; c.copper = 0; c.g.items = c.g.items.filter(it => it.weapon || it.gadget || !(num(it.value) > 0)); if(st.weapons){ c.g.items = c.g.items.filter(it => !it.weapon); c.wpn = {n:'Bare hands', d:1, a:0}; } say(c, `You lose ${st.weapons?'your weapons and ':''}all your treasure${lost?` (${lost} gp in coin)`:''}.`); break; }
      case 'copyTop': { c.g.q.shift(); const r = [d6(), d6()]; rec('Copies', r, 6, 0); const top = [...c.g.items].filter(i => num(i.value) > 0).sort((a,b)=>num(b.value)-num(a.value))[0]; if(!top){ say(c, `${sum(r)} copies of nothing: you have no treasure for him to take.`); break; } c.g.items = c.g.items.filter(i => i!==top); for(let i=0;i<sum(r);i++) c.g.items.push({id:Math.random().toString(36).slice(2,8), name:`Copy of ${top.name}`, value:num(top.value), uses:1}); say(c, `He takes your ${top.name} and gives you ${sum(r)} copies, each worth ${top.value} gp (no magic).`); break; }
      case 'tgems': { c.g.q.shift(); for(let i=0;i<(st.n||1);i++){ const g = gem(c); let s1; do { s1 = d6(); } while(s1===6); const z = SIZES[s1-1]; addItem(c, {name:`${z[0]} ${g[0].toLowerCase()}`, value:g[1]*z[1]}); } break; }
      case 'lightning': { c.g.q.shift(); const n = Math.max(0, 10 - Math.floor((num(c.at.ST)+num(c.at.DEX))/10)); if(!n){ say(c, 'You are too strong and quick: the gem never sights in on you.'); break; } const r = roll(n); rec('Lightning bolts', r, 6, 0); c.at.CON = num(c.at.CON) - sum(r); say(c, `The gem hits you ${n} time${n>1?'s':''}: ${sum(r)} hits. CON ${c.at.CON}.`); if(checkDeath(c)) return; break; }
      case 'setCon': { c.g.q.shift(); if(st.min!=null && num(c.at.CON) < st.min){ c.at.CON = st.min; say(c, `Your CON stands at ${st.min}.`); } if(st.full){ c.at.CON = num(c.max.CON); say(c, `CON back to full: ${c.at.CON}.`); } if(st.half){ const lost = Math.max(0, num(c.max.CON) - num(c.at.CON)); const g = Math.floor(lost/2); c.at.CON = num(c.at.CON) + g; say(c, `You get back ${g} CON. CON ${c.at.CON}.`); } if(st.add){ c.at.CON = Math.min(num(c.max.CON), num(c.at.CON) + st.add); say(c, `CON ${c.at.CON}.`); } break; }
      case 'gamble': { c.g.q.shift(); c.g.flags.gamb = num(c.g.flags.gamb) + num(c.g.flags[st.k]) * (st.mul||1); break; }
      case 'payN': { c.g.q.shift(); const a = spellStat(c), n = num(c.g.flags[st.k]); c.at[a] = num(c.at[a]) - n; say(c, `The spell costs you ${n} ${a}. ${a} ${c.at[a]}.`); if(num(c.at[a]) <= 0) return finish(c, 'dead'); break; }
      case 'bodyDice': { c.g.q.shift(); c.bodyDice = num(c.bodyDice) + st.n; say(c, `In a fight you now get ${c.bodyDice} extra dice from your new body.`); break; }
      case 'buyN': { c.g.q.shift(); let n = num(c.g.flags[st.k]); const per = st.per||100; if(n*per > num(c.gold)){ if(st.all){ say(c, `You cannot afford ${n*per} gp.`); break; } n = Math.floor(num(c.gold)/per); say(c, `You can only afford ${n}.`); } if(n <= 0) break; c.gold = num(c.gold) - n*per; say(c, `You pay ${n*per} gp.`); if(st.heal){ const g = Math.min(n, num(c.max.CON) - num(c.at.CON)); c.at.CON = num(c.at.CON) + Math.max(0,g); say(c, `CON ${c.at.CON}.`); } break; }
      case 'goldFlag': { c.g.q.shift(); let n = num(c.g.flags[st.k]) * (st.mul||1); if(n < 0) n = -Math.min(num(c.gold), -n); c.gold = num(c.gold) + n; if(st.gamb !== false) c.g.flags.gamb = num(c.g.flags.gamb) + n; if(n) say(c, `${n>0?'You win':'You lose'} ${Math.abs(n)} gp.`); break; }
      case 'untrip': { c.g.q.shift(); const hit = c.g.trip.filter(t => t.tag===st.tag); for(const t of hit){ c.at[t.a] = num(c.at[t.a]) - t.d; say(c, `${st.say||'Cured'}: ${t.a} ${c.at[t.a]}.`); } c.g.trip = c.g.trip.filter(t => t.tag!==st.tag); break; }
      case 'loseBow': { c.g.q.shift(); if(/bow/i.test(c.wpn && c.wpn.n || '')){ say(c, `Your ${c.wpn.n} is broken.`); c.wpn = {n:'Bare hands', d:1, a:0}; } c.g.items = c.g.items.filter(i => !(i.weapon && /bow/i.test(i.weapon.n||''))); break; }
      case 'mug': { c.g.q.shift(); const w = Math.min(num(c.gold), Math.max(0, num(c.g.flags.gamb))); c.gold = num(c.gold) - w; c.g.flags.stolen = num(c.g.flags.stolen) + w; say(c, `They take your winnings: ${w} gp.`); break; }
      case 'unmug': { c.g.q.shift(); const w = num(c.g.flags.stolen); if(w){ c.gold = num(c.gold) + w; c.g.flags.stolen = 0; say(c, `Your stolen winnings come back: ${w} gp.`); } break; }
      case 'oneHand': { c.g.q.shift(); if(/bow/i.test(c.wpn && c.wpn.n || '')){ say(c, `You cannot use your ${c.wpn.n} with one hand.`); c.g.items.push({id:Math.random().toString(36).slice(2,8), name:c.wpn.n, value:0, uses:1, weapon:c.wpn}); c.wpn = {n:'Bare hands', d:1, a:0}; } say(c, 'From now on you can use only one one-handed weapon at a time, and no bow.'); break; }
      case 'unOneHand': { c.g.q.shift(); c.perks = (c.perks||[]).filter(k => k!=='onehand'); c.g.flags.onehand = false; break; }
      case 'restoreST': { c.g.q.shift(); const hit = c.g.trip.filter(t => t.a==='ST' && t.d < 0 && t.tag!=='sting'); for(const t of hit) c.at.ST = num(c.at.ST) - t.d; c.g.trip = c.g.trip.filter(t => !hit.includes(t)); if(hit.length) say(c, `Your Strength comes back: ST ${c.at.ST}.`); break; }
      case 'learnPB': { c.g.q.shift(); c.spells = c.spells || []; if(!c.spells.includes('PB')){ c.spells.push('PB'); say(c, 'You learn Poor Baby.'); } break; }
      case 'srN2': { st.i = num(st.i); st.miss = num(st.miss); if(!savingRoll(c, st.lvl||1, st.attr||'LK')) st.miss++; if(c.g.over) return; st.i++; if(st.i < 2){ st.go = false; return; }
        c.g.q.shift(); const miss = st.miss; say(c, `You missed ${miss} of 2.`); c.g.q.unshift(...(miss===2 ? st.two : miss===1 ? st.one : (st.none||[]))); break; }
      case 'spellKill': { c.g.q.shift(); const d = spellDamage(c, c.g.spell); say(c, `${SPELLS[c.g.spell] ? SPELLS[c.g.spell].n : 'Your spell'} does ${d} hits against CON ${st.con}.`); return enter(c, d >= st.con ? st.to : st.fail); }
      case 'slaveSale': { c.g.q.shift(); const n = num(c.g.flags.slaves), v = n * (st.per||300); c.gold = num(c.gold) + v; c.g.flags.slaves = 0; say(c, `You sell ${n} slave${n===1?'':'s'} for ${v} gp.`); break; }
      case 'buyBow': { c.g.q.shift(); const p = num(c.g.flags.bp) + 5; if(num(c.gold) < p){ say(c, `You cannot afford ${p} gp.`); break; } c.gold = num(c.gold) - p; const w = {n:'Hand-crafted bow', d:num(c.g.flags.bd)||1, a:0, k:'bow'}; c.g.items.push({id:Math.random().toString(36).slice(2,8), name:`Hand-crafted bow (${w.d} dice)`, value:0, uses:1, weapon:w}); perk(c,'bowfine') || (c.perks = (c.perks||[]).concat('bowfine')); say(c, `You buy a hand-crafted bow for ${p} gp: at point-blank range you hit on 1 to 5 on one die.`); break; }
      case 'bigArmorOff': { c.g.q.shift(); if(c.arm && /^plate/i.test(c.arm.n||'')){ say(c, `You leave your ${c.arm.n} outside.`); c.arm = {n:'None', h:0}; } if(c.sh && num(c.sh.h) > 3 && !/buckler/i.test(c.sh.n||'')){ say(c, `You leave your ${c.sh.n} outside.`); c.sh = {n:'None', h:0}; } break; }
      case 'stalkerWpn': { c.g.q.shift(); c.g.saveWpn = c.wpn; c.wpn = {n:'Your chosen weapon', d:num(c.g.flags.sw)||1, a:num(c.g.flags.sa)}; say(c, `You both fight with ${c.wpn.d} dice${c.wpn.a?' + '+c.wpn.a:''}.`); break; }
      case 'spellTo': { c.g.q.shift(); const d = spellDamage(c, c.g.spell); c.g.flags[st.k] = d; say(c, `Your spell does ${d} hits.`); c.g.q.unshift(...(d > st.over ? st.win : st.under)); break; }
      case 'akFoe': { c.g.q.shift(); akFoeMake(c, st); break; }
      case 'akDmg': { c.g.q.shift(); const n = st.diff ? num(c.g.flags.akYouT) - num(c.g.flags.akFoeT) : st.you ? num(c.g.flags.akYouT) : num(st.n); if(n > 0){ const h = akDamage(c, n, {weapon:true}); say(c, `${st.label || 'You hit it'} for ${n}: it takes ${h}.`); } break; }
      case 'akAddMiss': { c.g.q.shift(); const cost = num(c.g.flags.mwc); if(cost > num(c.gold)){ say(c, `You cannot afford ${cost} gp.`); break; } c.gold = num(c.gold) - cost; const w = {n:st.n, d:Math.max(1, num(c.g.flags.mwd)), a:num(c.g.flags.mwa)}; c.g.items.push({id:Math.random().toString(36).slice(2,8), name:`${w.n} (${w.d} dice${w.a?' + '+w.a:''})`, value:0, weapon:w}); say(c, `You carry a ${w.n}: ${w.d} dice${w.a?' + '+w.a:''}${cost?`, for ${cost} gp`:''}.`); break; }
      case 'akAddFlag': { c.g.q.shift(); c.g.flags[st.k] = num(c.g.flags[st.k]) + num(st.from ? c.g.flags[st.from] : st.n); break; }
      case 'akPre': { c.g.q.shift(); c.g.akOdds = null; c.g.flags.akBet = 0; c.g.akf = {type:'', cls:st.cls, lvl:st.lvl||0, n:1, foes:[], name:st.name||'Your foe'}; break; }
      case 'akConSave': { c.g.q.shift(); c.g.flags.akCon0 = num(c.at.CON); break; }
      case 'akConBack': { c.g.q.shift(); const v = num(c.g.flags.akCon0); if(v > num(c.at.CON)){ c.at.CON = v; say(c, `An Arena wizard's Too-Bad Toxin restores your CON to ${v}.`); } break; }
      case 'akPayDebt': { c.g.q.shift(); const R = akRec(c), d = num(R.debt); if(num(c.gold) >= d){ c.gold = num(c.gold) - d; R.debt = 0; R.slave = false; say(c, `You pay Khazan ${d} gp: you are free.`); } else say(c, `You owe ${d} gp and have ${num(c.gold)}.`); break; }
      case 'akDebt': { c.g.q.shift(); const R = akRec(c); R.debt = num(R.debt) + 10 * num(c.g.flags[st.k]); say(c, `You owe the Empire ${R.debt} gp.`); break; }
      case 'goForced': { c.g.q.shift(); const id = c.g.flags.akForced; c.g.flags.akForced = ''; return enter(c, id); }
      case 'akFoeWpn': { c.g.q.shift(); if(c.g.akf) for(const x of c.g.akf.foes){ x.fd = st.d; x.fa = st.noAdds ? 0 : num(x.pa) + num(st.plus); } break; }
      case 'akSetFoe': { c.g.q.shift(); const x = c.g.akf && c.g.akf.foes[0]; if(x){ if(st.ar!=null) x.ar = st.ar; if(st.con!=null){ x.mr = st.con; x.mr0 = st.con; if(x.at) x.at.CON = st.con; } if(st.st!=null && x.at) x.at.ST = st.st; } if(st.down!=null && c.g.akf) c.g.akf.down = st.down; break; }
      case 'akExchange': { c.g.q.shift(); const y = youRoll(c, {turn:1, foes:[]}); const F = c.g.akf; let t = 0, rr = [], ad = 0; for(const x of F.foes.filter(z => num(z.mr) > akDownAt(c, z))){ if(x.fd!=null){ const r = roll(num(x.fd)); rr.push(...r); t += sum(r) + num(x.fa); ad += num(x.fa); } else { const d = T.monDice(c, x.mr, x.mr0), a = T.monAdds(c, x.mr, 1); const r = roll(d); rr.push(...r); t += sum(r) + a; ad += a; } }
        rec('Combat round', y.r, 6, y.adds, '', {name:F.name, dice:rr, adds:ad, tot:t, you:y.t});
        if(y.t > t){ const h = akDamage(c, y.t - t, {weapon:true}); say(c, `You ${y.t}, ${F.name} ${t}: it takes ${h}.`); } else if(t > y.t){ const h = hurt(c, t - y.t); if(h) c.g.akHits = true; say(c, `You ${y.t}, ${F.name} ${t}: you take ${h}. CON ${c.at.CON}.`); } else say(c, `You ${y.t}, ${F.name} ${t}: no damage.`); break; }
      case 'akHurtMiss': { c.g.q.shift(); const n = num(c.g.flags.lastMiss); if(n){ const h = hurt(c, n, true); c.g.akHits = true; say(c, `It gets you for ${h}. CON ${c.at.CON}.`); } break; }
      case 'srFlagLv': { c.g.q.shift(); const L = lvOf(c, 'f' + Math.max(1, num(c.g.flags[st.k]))); const x = srDo(c, L, st.attr||'LK'); c.g.q.unshift(...(x.ok ? st.pass : st.fail)); break; }
      case 'contest': { c.g.q.shift(); const rl = sp => { if(sp==='2dx'){ return daro(); } if(sp==='3dt'){ let r = roll(3), all = r.slice(); while(r[0]===r[1] && r[1]===r[2]){ r = roll(3); all.push(...r); } return all; } const m = String(sp).match(/^(\d+)d6$/); return roll(m ? +m[1] : 1); };
        const a = rl(st.you), b = rl(st.foe), ta = sum(a), tb = sum(b); rec('Who strikes first', a, 6, 0, '', {name:(c.g.akf && c.g.akf.name) || 'Your foe', dice:b, adds:0, tot:tb, you:ta}); say(c, `You roll ${ta}, your foe ${tb}.`);
        c.g.q.unshift(...(ta > tb ? st.win : ta < tb ? st.lose : (st.tie || st.lose))); break; }
      case 'contestSum': { c.g.q.shift(); const x = c.g.akf && c.g.akf.foes[0]; const fsum = st.foe.reduce((a,k) => a + num(x && x.at && x.at[k]), 0), ysum = st.you.reduce((a,k) => a + num(c.at[k]), 0); say(c, `Your foe's ${st.foe.join('+')} is ${fsum}; your ${st.you.join('+')} is ${ysum}.`); c.g.q.unshift(...(fsum > ysum ? st.foeWins : st.youWin)); break; }
      case 'loseMundane': { c.g.q.shift(); if(c.wpn && c.wpn.n!=='Bare hands' && !(c.wpn.magic || c.wpn.ench || c.g.mods.zap || (c.g.akBuy && c.g.akBuy.za) || (c.g.akMag && c.g.akMag.za))){ say(c, `Your ${c.wpn.n} is destroyed.`); c.wpn = {n:'Bare hands', d:1, a:0}; } c.g.items = c.g.items.filter(i => !(i.weapon && !i.weapon.magic)); break; }
      case 'akWizNext': { c.g.q.shift(); const L = num(c.g.akf && c.g.akf.lvl); return enter(c, ({1:'3B', 2:'24C', 3:'22A', 4:'17D', 5:'21B', 6:'25A'})[L] || '34A'); }
      case 'armor': { c.g.q.shift(); c.arm = Object.assign({}, st.arm); say(c, `You wear ${st.arm.n}.`); break; }
      case 'akOdds': { c.g.q.shift(); akOddsCalc(c); break; }
      case 'akMissile': { c.g.q.shift(); const w = akMissileWpn(c); const r = roll(w.stDice ? Math.max(1, num(c.at.ST)) : (hasItem(c,'silverArrows') && /bow/i.test(w.n||'') && !/crossbow|arbalest/i.test(w.n||'')) ? (book(c).arrowDice || 33) : Math.max(1, num(w.d))), t = sum(r) + num(w.a) + ttAdds(c); rec(`${w.n} hits`, r, 6, num(w.a) + ttAdds(c)); const h = akDamage(c, t, {weapon:w}); const x = c.g.akf.foes.find(z=>z); say(c, `Your ${w.n} hits for ${t}${t>h?`: ${t-h} on its armor or hide`:''}. It takes ${h}.`); if(st.ap) { c.ap = num(c.ap) + st.ap; say(c, `+${st.ap} AP for fantastic shooting.`); } break; }
      case 'akWeapon': { c.g.q.shift(); const f0 = {turn:1, foes:[]}; let y; if(st.bare){ const r = roll(1); y = {r, t:sum(r), adds:0}; } else y = youRoll(c, f0); let t = y.t; if(st.compare){ c.g.flags.akStop = t >= num(c.g.flags.akFoeT); c.g.flags.akYouT = t; rec(st.label || 'Your blow', y.r, 6, y.adds); say(c, `You roll ${t} against its ${num(c.g.flags.akFoeT)}.`); break; } if(st.div) t = Math.ceil(t / st.div); if(st.excess) t = Math.max(0, t - num(c.g.flags.akFoeT)); rec(st.label || 'Your blow', y.r, 6, y.adds); const h = akDamage(c, t, {noArmor:!!st.noArmor, weapon:true}); say(c, `${st.label || 'You strike'} for ${t}${t>h?`, ${t-h} on its hide`:''}: it takes ${h}.`); c.g.flags.turns = num(c.g.flags.turns) + (st.turn===false?0:1); break; }
      case 'akFoeAll': { c.g.q.shift(); const F = c.g.akf; let t = 0, rr = [], ad = 0; for(const x of F.foes.filter(z => num(z.mr) > akDownAt(c, z))){ if(x.fd!=null){ const r = roll(num(x.fd)); rr.push(...r); t += sum(r) + num(x.fa); ad += num(x.fa); } else { const d = T.monDice(c, x.mr, x.mr0), a = T.monAdds(c, x.mr, 1); const r = roll(d); rr.push(...r); t += sum(r) + a; ad += a; } }
        if(st.mul) t *= st.mul; if(st.store){ c.g.flags.akFoeT = t; rec(`${F.name} attacks`, rr, 6, ad); say(c, `${F.name} rolls ${t}.`); break; }
        if(st.half && /^plate/i.test(c.arm && c.arm.n || '')) t = Math.floor(t/2); const h = hurt(c, t, !!st.noArmor); if(h) c.g.akHits = true; rec(`${F.name} attacks`, rr, 6, ad); say(c, `${F.name} hits you for ${t}: you take ${h}. CON ${c.at.CON}.`); break; }
      case 'akHurt': { c.g.q.shift(); let n = st.n; if(st.mr) n = akMR(c); if(st.fromFlag) n = num(c.g.flags[st.fromFlag]); if(typeof n==='string'){ const r = rollExpr(n); rec(st.label || 'Hits', r.r, 6, r.t - sum(r.r)); n = r.t; } if(st.plusAdds && c.g.akf && c.g.akf.foes[0]) n += num(c.g.akf.foes[0].fa); if(st.half && /^plate/i.test(c.arm && c.arm.n || '')) n = Math.floor(n/2); const h = hurt(c, n, !st.armor); if(h) c.g.akHits = true; say(c, `${st.label ? st.label+': ' : ''}you take ${h}. CON ${c.at.CON}.`); break; }
      case 'akRet': { c.g.q.shift(); const b = c.g.akf && c.g.akf.base; if(!b) break; const id = b + st.part; return enter(c, book(c).S[id] ? id : b); }
      case 'akDown': { c.g.q.shift(); if(c.g.akf) c.g.akf.down = st.v; break; }
      case 'akWin': { c.g.q.shift(); akWin(c, st); break; }
      case 'akDraw': { c.g.q.shift(); const R = akRec(c); R.fights = num(R.fights) + 1; if(num(c.g.flags.akBet)) say(c, 'No one won: your bet stands void.'); c.g.flags.akBet = 0; c.g.akOdds = null; break; }
      case 'akLose': { c.g.q.shift(); const R = akRec(c); R.fights = num(R.fights) + 1; const b = num(c.g.flags.akBet); if(b){ c.gold = Math.max(0, num(c.gold) - b); say(c, `Your bet of ${b} gp is lost.`); c.g.flags.akBet = 0; } c.g.akOdds = null; break; }
      case 'akMercy': { c.g.q.shift(); const r = d6(), t = num(c.g.flags.turns); rec('The crowd\'s thumbs', [r], 6, 0, r < t ? 'Spared' : 'Thumbs down'); say(c, `You lasted ${t} combat turn${t===1?'':'s'}; the die shows ${r}.`); c.g.q.unshift(...(r < t ? st.pass : st.fail)); break; }
      case 'akSpeed': { c.g.q.shift(); if(c.at.SPD!=null && c.at.SPD!=='') break; let r = roll(3), all = r.slice(); while(r[0]===r[1] && r[1]===r[2]){ r = roll(3); all.push(...r); } c.at.SPD = sum(all); rec('Your Speed', all, 6, 0); say(c, `You have no Speed rating, so you roll one: SPD ${c.at.SPD}.`); break; }
      case 'akWizSet': { c.g.q.shift(); const x = c.g.akf && c.g.akf.foes[0]; if(x && x.at){ const k = st.wiz ? 'WIZ' : 'ST'; x.at[k] = num(x.at[k]) + num(st.wiz != null ? st.wiz : st.st); if(st.say) say(c, `${st.say} ${k} now ${x.at[k]}.`); } break; }
      case 'akIfWiz': { c.g.q.shift(); const x = c.g.akf && c.g.akf.foes[0]; const v = x && x.at ? num(x.at[st.a]) : 0; c.g.q.unshift(...(st.op==='<' ? v < st.v : v >= st.v) ? st.pass : st.fail); break; }
      case 'akWizHit': { c.g.q.shift(); const x = c.g.akf && c.g.akf.foes[0]; const n = st.iq ? num(x.at.IQ) * (st.mul||1) : rollExpr(st.n).t + (st.adds ? num(x.fa) - num(st.wadds) : 0); if(st.cost){ x.at.ST = num(x.at.ST) - st.cost; } const h = hurt(c, n, !st.armor && !(st.ench && c.arm && c.arm.magic) ? true : false); c.g.flags.akLastHit = h; if(h) c.g.akHits = true; say(c, `${st.label}: ${n} hits, you take ${h}. CON ${c.at.CON}.`); break; }
      case 'akHeal': { c.g.q.shift(); const miss = Math.max(0, num(c.max.CON) - num(c.at.CON)); let n = Math.min(miss, num(st.free ? c.g.flags[st.free] : c.g.flags[st.k]) * (st.free ? (st.rate || 1) : 1));
        if(!st.free){ n = Math.min(n, Math.floor(num(c.gold) / (st.per||100))); c.gold = num(c.gold) - n * (st.per||100); }
        c.at.CON = num(c.at.CON) + n; if(n) c.g.flags.akHealed = true; if(n) say(c, `${st.free ? (st.label || 'Poor Baby') : 'Healing'}: ${n} CON${st.free ? '' : ` for ${n * (st.per||100)} gp`}. CON ${c.at.CON}.`); break; }
      case 'akPay': { c.g.q.shift(); const n = Math.min(num(c.gold), st.n); c.gold = num(c.gold) - n; say(c, `You pay ${n} gp.`); break; }
      case 'akNext': { c.g.q.shift(); akNext(c, st); break; }
      case 'akPrize': { c.g.q.shift(); akPrize(c, st); break; }
      case 'akSet': { c.g.q.shift(); const R = akRec(c); Object.assign(R, st.v); break; }
      case 'akDDset': { c.g.q.shift(); c.g.akMag = c.g.akMag || {}; c.g.akMag.dd = {a:st.a, from:st.from, turns:1}; break; }
      case 'akExpel': { c.g.q.shift(); const R = akRec(c); const w = Math.min(num(c.gold), num(R.won)); c.gold = num(c.gold) - w; c.g.noBonus = true; R.expelled = true; c.g.items = c.g.items.filter(i => !i.akWon); return finish(c, 'out'); }
      case 'loseFlagGold': { c.g.q.shift(); const n = Math.min(num(c.gold), num(c.g.flags[st.k])); c.gold = num(c.gold) - n; say(c, `You pay ${n} gp.`); break; }
      case 'spendQ': { c.g.q.shift(); const q = Math.floor(num(c.gold)/4); if(q){ c.gold = num(c.gold) - q; say(c, `You spend ${q} gp.`); } break; }
      case 'tithe': { c.g.q.shift(); const t = Math.ceil(num(c.gold) * 0.1); c.gold = num(c.gold) - t; say(c, `You pay Maximilian his 10%: ${t} gp.`); break; }
      case 'itemN': { c.g.q.shift(); const n = st.k ? num(c.g.flags[st.k]) : num(st.n); for(let i=0;i<n;i++) c.g.items.push({id:Math.random().toString(36).slice(2,8), name:st.name, value:num(st.value), uses:1, ...(st.weapon?{weapon:Object.assign({}, st.weapon)}:{})}); say(c, n ? `You take ${n} × ${st.name}.` : `There is no ${st.name.toLowerCase()} to take.`); break; }
      case 'giveItem': { c.g.q.shift(); const L = c.g.items.filter(i => !i.weapon || true); if(!L.length){ say(c, 'You have nothing to give.'); c.g.flags[st.k] = -1; break; }
        c.g.q.unshift({t:'choose', q:st.q || 'Which item?', o: L.map(i => [`${i.name}${num(i.value)?` (${i.value} gp)`:''}`, [{t:'giveOne', id:i.id, k:st.k}], null, null])}); break; }
      case 'giveOne': { c.g.q.shift(); const it = c.g.items.find(i => i.id===st.id); if(!it) break; c.g.items = c.g.items.filter(i => i!==it); c.g.flags[st.k] = num(it.value); say(c, `You give up ${it.name}.`); break; }
      case 'sellHalf': { c.g.q.shift(); const sell = c.g.items.filter(i => num(i.value) > 0); if(!sell.length){ say(c, 'You have nothing of value to sell.'); if(st.then) c.g.q.unshift(...st.then); break; }
        c.g.q.unshift({t:'choose', q:`Sell which find for half its value?`, o: [...sell.map(i => [`${i.name} (${Math.floor(num(i.value)/2)} gp)`, [{t:'sellOne', id:i.id}, ...(st.then||[])], null, null]), ['Sell nothing more', [...(st.then||[])], null, null]]}); break; }
      case 'sellOne': { c.g.q.shift(); const it = c.g.items.find(i => i.id===st.id); if(!it) break; const v = Math.floor(num(it.value)/2); c.g.items = c.g.items.filter(i => i!==it); addMoney(c, v, 'gp'); say(c, `You sell ${it.name} for ${v} gp.`); break; }
      case 'regainLost': { c.g.q.shift(); const L = c.g.lostItems || []; if(!L.length){ say(c, 'You have lost nothing in this dungeon to get back.'); break; }
        c.g.q.unshift({t:'choose', q:'Get back any one thing you lost in this dungeon:', o: L.map((e, i) => [e.n, [{t:'regainOne', i}], null, null])}); break; }
      case 'regainOne': { c.g.q.shift(); const L = c.g.lostItems || [], e = L[st.i]; if(!e) break; L.splice(st.i, 1);
        if(e.k==='gold') addMoney(c, e.v, 'gp'); else if(e.k==='wpn'){ if(c.wpn && c.wpn.n!=='Bare hands') c.g.items.push({id:Math.random().toString(36).slice(2,8), name:`${c.wpn.n} (${c.wpn.d} dice)`, value:0, uses:1, weapon:c.wpn}); c.wpn = e.w; } else if(e.k==='arm') c.arm = e.w; else if(e.k==='sh') c.sh = e.w; else if(e.k==='half'){ const it = c.g.items.find(i => i.id===e.id); if(it) it.value = num(it.value) + e.v; } else if(e.k==='item') c.g.items.push(e.it);
        say(c, `You get back ${e.n}.`); break; }
      case 'massacre': { if(st.k==null){ const k = d6(); rec('How many you kill', [k], 6, 0); st.k = k; c.g.flags.killed = num(c.g.flags.killed) + k; say(c, `You kill ${k} this turn (${c.g.flags.killed} so far).`); st.go = false; return; } c.g.q.shift(); const al = d6(); rec('Alarm die', [al], 6, 0); say(c, `Alarm die: ${al}.`); if(al===6){ say(c, 'A six: the alarm!'); return enter(c, st.alarm); } break; }
      case 'apFlag': { c.g.q.shift(); const n = num(c.g.flags[st.k]) * st.per; if(n){ c.ap = num(c.ap) + n; say(c, `+${n} adventure points.`); } c.g.flags[st.k] = 0; break; }
      case 'marginDice': { c.g.q.shift(); const n = num(c.g.flags.margin); const r = roll(n); const h = sum(r); rec('Spat teeth', r, 6, 0); c.at.CON = num(c.at.CON) - h; say(c, `You take ${h}. CON ${c.at.CON}.`); if(checkDeath(c)) return; break; }
      case 'holes': { if(!st.list){ st.list = []; if(c.wpn && c.wpn.n!=='Bare hands') st.list.push({k:'wpn', n:c.wpn.n}); if(c.arm && c.arm.n && c.arm.n!=='None') st.list.push({k:'arm', n:c.arm.n}); if(c.sh && c.sh.n && c.sh.n!=='None') st.list.push({k:'sh', n:c.sh.n}); for(const it of c.g.items) st.list.push({k:'item', id:it.id, n:it.name}); if(num(c.gold)>0) st.list.push({k:'gold', n:'your coins'}); st.i = 0; st.lost = []; }
        if(!st.list.length){ c.g.q.shift(); say(c, 'You carry nothing for the holes to take.'); break; }
        { const e = st.list[st.i]; c.g.lostItems = c.g.lostItems || [];
          if(!savingRoll(c, 1, 'LK')){
            if(e.k==='gold'){ const b = num(c.gold); c.gold = Math.floor(b/2); st.lost.push(`half your coins (${b-c.gold} gp)`); c.g.lostItems.push({k:'gold', n:`${b-c.gold} gp`, v:b-c.gold}); }
            else if(e.k==='wpn'){ c.g.lostItems.push({k:'wpn', n:c.wpn.n, w:Object.assign({}, c.wpn)}); st.lost.push(c.wpn.n); c.wpn = {n:'Bare hands', d:1, a:0}; }
            else if(e.k==='arm'){ c.g.lostItems.push({k:'arm', n:c.arm.n, w:Object.assign({}, c.arm)}); st.lost.push(c.arm.n); c.arm = {n:'None', h:0}; }
            else if(e.k==='sh'){ c.g.lostItems.push({k:'sh', n:c.sh.n, w:Object.assign({}, c.sh)}); st.lost.push(c.sh.n); c.sh = {n:'None', h:0}; }
            else { const it = c.g.items.find(i => i.id===e.id); if(it){ if(num(it.value)){ const v0 = num(it.value); it.value = Math.floor(v0/2); st.lost.push(it.name+' (half value)'); c.g.lostItems.push({k:'half', id:it.id, n:it.name+' (the lost half of its value)', v:v0-it.value}); } else { c.g.items = c.g.items.filter(i=>i!==it); st.lost.push(it.name); c.g.lostItems.push({k:'item', n:it.name, it:Object.assign({}, it)}); } } }
            say(c, `A hole takes ${st.lost[st.lost.length-1]}.`); }
          else say(c, `${e.n[0].toUpperCase()+e.n.slice(1)} survives.`);
          st.i++; if(st.i < st.list.length){ st.go = false; return; } }
        c.g.q.shift(); say(c, st.lost.length ? `Portable holes took: ${st.lost.join(', ')}.` : 'All your things survive the holes.'); break; }
      case 'lowest': { c.g.q.shift(); const ks = ATTRS(c); const k = ks.reduce((a,b)=>num(c.at[b])<num(c.at[a])?b:a, ks[0]); if(st.op==='double') st.v = num(c.at[k]); c.at[k] = num(c.at[k]) + st.v; if(k==='CON') c.max.CON = num(c.max.CON) + st.v; say(c, `${k} +${st.v} → ${c.at[k]}.`); break; }
      case 'halfCon': { c.g.q.shift(); const h = Math.floor(num(c.at.CON)/2); c.at.CON = num(c.at.CON) - h; say(c, `You take ${h} hits. CON ${c.at.CON}.`); if(checkDeath(c)) return; break; }
      case 'talAsk': { c.g.q.shift(); c.tal = c.tal || {}; if(c.pregen){ for(const k of [].concat(st.k)) if(!(k in c.tal)) c.tal[k] = 0; } const need = [].concat(st.k).filter(k => !(k in c.tal)); if(!need.length) break;
        const k = need[0]; c.g.q.unshift({t:'num', q:`Does ${c.name||'your hero'} have a ${k} talent? Enter its rating (0 if not).`, hint:'Deluxe Tunnels & Trolls talents: the book lets this one stand in for the roll. You are asked once and it is kept with this hero.', k:'_tal', min:0, max:99, quick:[0], btn:'OK', say:`${k} talent:`, then:[{t:'talSet', k}]}, {t:'talAsk', k:st.k}); break; }
      case 'talSet': { c.g.q.shift(); c.tal = c.tal || {}; c.tal[st.k] = num(c.g.flags._tal); if(st.k && c.tal[st.k]) say(c, `${st.k} talent ${c.tal[st.k]} noted for ${c.name||'this hero'}.`); break; }
      case 'talUp': { c.g.q.shift(); c.tal = c.tal || {}; const up = [].concat(st.k).filter(k => num(c.tal[k]) > 0); for(const k of up) c.tal[k] = num(c.tal[k]) + 1; if(up.length) say(c, `Improved by one: ${up.join(', ')}.`); break; }
      case 'srTimes': { if(st.i==null){ st.i = 0; st.miss = 0; st.ap0 = num(c.ap); }
        { const made = savingRoll(c, st.lvl||1, st.attr); if(c.g.over) return; st.i++; if(!made) st.miss++;
          if(st.i < st.n && (made || st.all)){ st.go = false; return; } }
        c.g.q.shift(); const ap0 = st.ap0, miss = st.miss, ok = miss === 0;
        if(st.missFlag) c.g.flags[st.missFlag] = miss; if(st.apIfAll && !ok && num(c.ap) !== ap0){ say(c, 'You missed one, so those rolls earn no adventure points.'); c.ap = ap0; }
        c.g.q.unshift(...(ok ? st.pass : st.fail)); break; }
      case 'missHits': { c.g.q.shift(); const n = num(c.g.flags[st.k]); const r = roll(n), raw = sum(r), h = Math.max(0, raw - armor(c)); c.at.CON = num(c.at.CON) - h; rec('Arrows', r, 6, 0); say(c, `${n} ${n===1?'arrow':'arrows'} hit for ${raw}${armor(c)?`; your armor takes ${Math.min(raw, armor(c))}`:''}: you take ${h}. CON ${c.at.CON}.`); if(checkDeath(c)) return; if(st.apx && h){ c.ap = num(c.ap) + st.apx*h; say(c, `+${st.apx*h} adventure points.`); } break; }
      case 'climbSeq': { st.i = num(st.i); let fell = 0; { const [lvl, attr] = st.seq[st.i]; const m = margin(c, lvl, attr); if(c.g.over) return; if(m.ok){ st.i++; if(st.i < st.seq.length){ say(c, `Hold ${st.i} of ${st.seq.length}: you climb on.`); st.go = false; return; } } else fell = Math.max(1, m.miss); }
        c.g.q.shift(); const again = Object.assign({}, st, {i:0, go:false});
        if(!fell){ say(c, 'You make it to the top.'); c.g.q.unshift(...st.then); break; }
        c.at.CON = num(c.at.CON) - fell; say(c, `You fall back and take ${fell}. CON ${c.at.CON}.`); if(checkDeath(c)) return; if(st.giveUp) c.g.q.unshift({t:'choose', q:'You fell back. Try the climb again?', o:[['Climb again', [again]], ['Give up on the climb', st.giveUp]]}); else c.g.q.unshift(again); break; }
      case 'recover': { const goal = Math.floor(num(c.max.CON) * (st.frac||0.5)); if(num(c.at.CON) >= goal){ c.g.q.shift(); say(c, `You are back to ${c.at.CON} CON.`); c.g.q.unshift(...st.then); break; }
        st.day = num(st.day) + 1; { const r = d6(); rec(`Day ${st.day} of recovery`, [r], 6, -2); const g = r - 2; c.at.CON = Math.min(goal, num(c.at.CON) + g); say(c, `Day ${st.day}: ${g>=0?'+':''}${g} CON. CON ${c.at.CON}.`); }
        if(num(c.at.CON) <= 0){ c.g.q.shift(); say(c, 'You weaken and die.'); c.g.q.unshift(...st.dead); break; }
        if(num(c.at.CON) >= goal || st.day >= 400){ c.g.q.shift(); say(c, `After ${st.day} days you have half your CON back (${c.at.CON}).`); c.g.q.unshift(...st.then); break; }
        st.go = false; return; }
      case 'swapST': { c.g.q.shift(); const t = c.at.ST; c.at.ST = c.at.IQ; c.at.IQ = t; c.type = 'Warrior'; say(c, `You are now a fighter: ST ${c.at.ST}, IQ ${c.at.IQ}.`); break; }
      case 'trChance': { c.g.q.shift(); const r = d6(); rec('Treasure chance', [r], 6, 0); if(r <= st.tr){ say(c, `Treasure roll: ${r}. It has treasure.`); treasure(c, st.magic); } else say(c, `Treasure roll: ${r}. No treasure.`); break; }
      case 'wmCount': { c.g.q.shift(); break; }
      case 'tempStat': c.g.q.shift(); c.at[st.a] = num(c.at[st.a]) + st.v; c.g.tmp = c.g.tmp || []; c.g.tmp.push({a:st.a, v:st.v, left:st.rooms||2}); say(c, `${st.a} ${st.v>0?'+':''}${st.v} until you leave the next room.`); break;
      case 'srLog0': c.g.q.shift(); c.g.srLog = []; break;
      case 'apSR': { c.g.q.shift(); const n = (c.g.srLog||[]).reduce((a,b)=>a+b,0) * st.mult; c.ap = num(c.ap) + n; say(c, `+${n} adventure points (${st.mult} times the dice you rolled).`); break; }
      case 'hellblade': c.g.q.shift(); addItem(c, {name:'Hellblade', value:300, weapon:{n:'Hellblade', d:Math.max(1, T.lvl(c)), a:num(c.at.WIZ), magic:true}, note:'Dice equal to your level, adds equal to your WIZ when you found it.'}); break;
      case 'wpnMod': c.g.q.shift(); if(c.wpn && c.wpn.n!=='Bare hands'){ Object.assign(c.wpn, st.mod); say(c, `Your ${c.wpn.n}: ${st.say}`); } break;
      case 'delItem': c.g.q.shift(); c.g.items = c.g.items.filter(i=>i.k!==st.k); if(c.wpn && c.wpn.k===st.k){ const back = [...c.g.items].reverse().find(i=>i.weapon); if(back){ c.wpn = back.weapon; c.g.items = c.g.items.filter(i=>i!==back); say(c, `You take up your ${c.wpn.n} again.`); } else c.wpn = {n:'Bare hands', d:1, a:0}; } break;
      case 'wizMax': c.g.q.shift(); if(c.max){ c.max.WIZ = num(c.max.WIZ || c.at.WIZ) + (st.plus||0); c.at.WIZ = c.max.WIZ; say(c, `Your WIZ is restored to ${c.at.WIZ}${st.plus?' and raised by '+st.plus:''}.`); } break;
      case 'heal': c.g.q.shift(); if(num(c.at.CON) < num(c.max.CON)){ c.at.CON = num(c.max.CON); } break;
      case 'rescue': { c.g.q.shift(); const v = num(c.at.CON);
        if(v > -10){ say(c, `CON ${v}: you look dead, but Umslopagaas can still save you. He heals you, takes all your money (${num(c.gold)} gp) and his ring back.`); c.gold = 0; c.silver = 0; c.copper = 0; c.at.CON = num(c.max.CON); c.g.noBonus = true; return finish(c, 'out'); }
        say(c, `CON ${v}: you are truly dead.`); return finish(c, 'dead'); }
      case 'statRoll': { c.g.q.shift(); const x = rollExpr(st.d.replace(/^1d6/,'d6')); rec(st.a+(st.sub?' loss':' gain'), x.r, 6, 0); const b = num(c.at[st.a]); let v = st.sub ? b - x.t : b + x.t; if(st.sub){ c.at[st.a] = v; say(c, `${st.a} ${b} → ${v}${st.why?' ('+st.why+')':''}.`); if(v <= 0){ say(c, st.a==='ST' ? 'You starve to death.' : 'It kills you.'); return finish(c, 'dead'); } break; } if(st.cap) v = Math.min(v, num(c.max[st.a]) || v); c.at[st.a] = v; if(st.a==='CON' && v > num(c.max.CON)) c.max.CON = v; if(['ST','WIZ'].includes(st.a) && c.max && v > num(c.max[st.a]) && !st.cap) c.max[st.a] = v; say(c, `${st.a} ${b} → ${v}.`); break; }
      case 'addFlag': c.g.q.shift(); c.g.flags[st.k] = num(c.g.flags[st.k]) + st.v; break;
      case 'perk': c.g.q.shift(); c.perks = c.perks || []; if(!c.perks.includes(st.k)) c.perks.push(st.k); c.inv = c.inv || []; if(st.name && !c.inv.includes(st.name)) c.inv.push(st.name); say(c, `You now have: ${st.name || st.k}.${st.note?' '+st.note:''}`); mark(c, st.name || st.k); break;
      case 'wpn': c.g.q.shift(); if(st.keep && c.wpn && c.wpn.n!=='Bare hands') c.g.items.push({id:Math.random().toString(36).slice(2,8), name: c.wpn.n + ' (' + c.wpn.d + ' dice' + (c.wpn.a?' '+sg(c.wpn.a):'') + ')', value:0, uses:1, weapon: c.wpn, k: c.wpn.k||''}); c.wpn = Object.assign({}, st.w); say(c, `Your weapon is now ${st.w.n} (${st.w.d} dice${st.w.a?' '+sg(st.w.a):''}).${st.note?' '+st.note:''}`); mark(c, st.w.n); break;
      case 'loseGear': { c.g.q.shift(); const bits = [];
        { const L = c.g.lostItems = c.g.lostItems || [];
          if(st.money && num(c.gold)>0) L.push({k:'gold', n:`${num(c.gold)} gp`, v:num(c.gold)});
          if(st.weapon && c.wpn && c.wpn.n!=='Bare hands') L.push({k:'wpn', n:c.wpn.n, w:Object.assign({}, c.wpn)});
          if(st.armor && c.arm && num(c.arm.h)) L.push({k:'arm', n:c.arm.n, w:Object.assign({}, c.arm)});
          if(st.armor && c.sh && num(c.sh.h)) L.push({k:'sh', n:c.sh.n, w:Object.assign({}, c.sh)});
          if(st.items || st.finds) for(const it of c.g.items) L.push({k:'item', n:it.name, it:Object.assign({}, it)}); }
        if(st.money){ bits.push(`${num(c.gold)} gp`); c.gold = 0; c.silver = 0; c.copper = 0; }
        if(st.weapon){ bits.push(c.wpn.n); c.wpn = {n:'Bare hands', d:1, a:0}; if(st.keepSpare){ const sp = c.g.items.find(i => i.weapon); if(sp){ c.wpn = Object.assign({}, sp.weapon); c.g.items = c.g.items.filter(i => i!==sp); say(c, `You draw your ${c.wpn.n}.`); } } }
        if(st.items){ c.g.items = []; c.inv = []; }
        if(st.armor){ if(num(c.arm&&c.arm.h)) bits.push(c.arm.n+' armor'); c.arm = {n:'None', h:0}; c.sh = {n:'None', h:0}; }
        if(st.finds){ c.g.items = []; }
        say(c, `You lose ${bits.join(', ') || 'nothing of note'}.`); break; }
      case 'allAttr': { c.g.q.shift(); for(const k of ATTRS(c)){ const b = num(c.at[k]); c.at[k] = st.op==='set' ? st.v : st.op==='add' ? b + st.v : Math.floor(b/2); if(k==='CON') c.max.CON = st.op==='set' ? st.v : st.op==='add' ? num(c.max.CON) + st.v : Math.max(1, Math.floor(num(c.max.CON)/2)); } say(c, st.op==='set' ? `Every attribute is now ${st.v}.` : st.op==='add' ? `Every attribute goes up by ${st.v}.` : 'Every attribute is halved.'); if(checkDeath(c)) return; break; }
      case 'jewels': { c.g.q.shift(); const n = st.flag ? num(c.g.flags[st.flag]) : (st.n||1); if(!n) say(c,'You have no stones to show for it.'); for(let i=0;i<n;i++) jewel(c, st.size); break; }
      case 'treasures': c.g.q.shift(); for(let i=0;i<(st.nFlag ? num(c.g.flags[st.nFlag]) : (st.n||1));i++) treasure(c, !!st.magic); break;
      case 'srx': { c.g.q.shift(); const x0 = srWith(c, st), r = {ok:x0.ok, miss: x0.ok ? 0 : Math.max(1, x0.need - x0.tot), fumble: !!x0.fumble || (!x0.ok && x0.dice && x0.dice.length===2 && x0.dice[0]+x0.dice[1]===3)}; c.g.flags.margin = r.miss;
        c.g.q.unshift(...(r.ok ? (st.pass||[]) : r.fumble && st.fumble ? st.fumble : r.miss >= (st.big||10) && st.bigMiss ? st.bigMiss : (st.fail||[]))); if(checkDeath(c)) return; break; }
      case 'marginHit': { c.g.q.shift(); const n = num(c.g.flags.margin); c.at.CON = num(c.at.CON) - n; say(c, `You take ${n} off your CON. CON ${c.at.CON}.`); if(checkDeath(c)) return; break; }
      case 'spellDmg': { c.g.q.shift(); const k = st.spell || c.g.spell, d = spellDamage(c, k);
        let ok;
        if(st.foe){ const left = Math.max(0, num(c.g.flags[st.foe]) - d); c.g.flags[st.foe] = left; say(c, `Your ${SPELLS[k]?SPELLS[k].n:'spell'} does ${d} hits. ${st.name||'Your foe'} has ${left} left.`); ok = left <= 0; }
        else { ok = d > (st.over||0); say(c, `Your ${SPELLS[k]?SPELLS[k].n:'spell'} does ${d} hits${st.over?`, needing more than ${st.over}`:''}.`); }
        c.g.q.unshift(...((ok ? st.pass : st.fail) || [])); break; }
      case 'foeHits': { c.g.q.shift(); foeHitsOnly(c, num(c.g.flags[st.foe]), st.name||'It'); if(checkDeath(c)) return; break; }
      case 'light': { c.g.q.shift(); let ok = true;
        if(hasKit(c,'torch') || hasKit(c,'lantern')) say(c, `You light your ${hasKit(c,'lantern')?'lantern':'torch'}.`);
        else if(perk(c,'pearl')) say(c, 'Your black pearl lets you see in the dark.');
        else if(canCast(c,'WOW')){ if(!payCast(c,'WOW')) ok = false; }
        else { ok = false; say(c, 'You have no way to make a light.'); }
        if(!ok && !(st.fail && st.fail.length)){ say(c, 'Choose something else.'); c.g.q.unshift(...JSON.parse(JSON.stringify(book(c).S[c.g.sec].s))); break; }
        c.g.q.unshift(...((ok ? st.pass : st.fail) || [])); break; }
      case 'pay': c.g.q.shift(); if(canCast(c, st.k)) payCast(c, st.k); break;
      case 'loseKit': c.g.q.shift(); c.kit = (c.kit||[]).filter(x=>x!==st.k); break;
      /* ---------- Agent of Death ---------- */
      case 'kremm': { c.g.q.shift(); const n = num(st.n), w = num(c.at.WIZ);
        if(w < n || c.g.flags.noMagic){ say(c, `You haven't the ${n} kremm for that (WIZ ${w}).`); c.g.q.unshift(...(st.no||[])); break; }
        c.at.WIZ = w - n; c.g.trip.push({a:'WIZ', d:-n}); const ap = n * (T.R(c).spellAP||0); if(ap) c.ap = num(c.ap) + ap;
        say(c, `${st.label || 'The spell'} costs ${n} kremm: WIZ ${w} → ${c.at.WIZ}.${ap?` +${ap} AP.`:''}`);
        if(st.dieAt0 && num(c.at.WIZ) <= 0){ say(c, 'It takes your last strength: your heart bursts.'); return finish(c, 'dead'); }
        c.g.q.unshift(...(st.then||[])); break; }
      case 'aoStrike': { c.g.q.shift(); const y = youRoll(c, {turn:1}); let t = y.t; if(c.wpn && c.wpn.dmgMul) t = (t - y.adds) * c.wpn.dmgMul + y.adds;
        rec(st.label || 'Your strike', y.r, 6, y.adds); c.g.flags[st.k||'aoDmg'] = t; say(c, `${st.say || 'You strike'} for ${t} hits.`); break; }
      case 'aoSpellHit': { c.g.q.shift(); let n; if(st.spell==='TTYF'){ n = num(c.at.IQ) * (st.lvl||1); say(c, `Take That You Fiend at level ${st.lvl||1}: your IQ (${c.at.IQ}) × ${st.lvl||1} = ${n} hits.`); } else { n = spellDamage(c, st.spell); say(c, `${SPELLS[st.spell].n}: ${n} hits.`); } c.g.flags[st.k||'aoDmg'] = n; break; }
      case 'aoLvlDice': { c.g.q.shift(); const k = Math.min(st.max||999, Math.max(1, T.lvl(c))), r = roll(k), v = sum(r) * (st.mul||1); rec(st.label || 'Level dice', r, 6, 0); c.g.flags[st.k||'aoLv'] = v; if(st.gold){ addMoney(c, v, 'gp'); } say(c, `${st.say || 'You roll'} ${sum(r)}${st.mul?' × '+st.mul:''} = ${v}${st.gold?' gp':''}.`); break; }
      case 'aoPct': { c.g.q.shift(); const r = Array.from({length:st.n||1}, () => rnd(100)), v = sum(r) * (st.mul||1); rec(st.label || 'Percentile dice', r, 100, 0); c.g.flags[st.k||'aoPct'] = v; if(st.gold){ addMoney(c, v, 'gp'); mark(c, `${v} gp`); } say(c, `${st.say || 'You roll'} ${r.join(' + ')} = ${v}${st.gold?' gp':''}.`); break; }
      case 'aoTurnOver': { c.g.q.shift(); const give = c.g.items.filter(i => i.dw), v = give.reduce((a, i) => a + num(i.value), 0); c.g.items = c.g.items.filter(i => !i.dw); if(c.wpn && c.wpn.dw){ c.wpn = {n:'Bare hands', d:1, a:0}; const sp = c.g.items.find(i => i.weapon); if(sp){ c.wpn = Object.assign({}, sp.weapon); c.g.items = c.g.items.filter(i => i!==sp); } }
        const ap = v * (st.mul||10); c.ap = num(c.ap) + ap; say(c, give.length ? `You hand over the dwarves' treasure (${give.map(i=>i.name).join(', ')}; ${v} gp): +${ap} adventure points.` : 'You have no treasure from the dwarves to hand over.'); break; }
      case 'aoPick': { c.g.q.shift(); const d = Math.max(1, num(c.g.flags.pickD)); if(c.wpn && c.wpn.n!=='Bare hands') c.g.items.push({id:Math.random().toString(36).slice(2,8), name:`${c.wpn.n} (${c.wpn.d} dice${c.wpn.a?' '+sg(c.wpn.a):''})`, value:0, uses:1, weapon:c.wpn, k:c.wpn.k||''}); c.wpn = {n:'Magic dwarvish pick', d, a:0, stAdds2:true, magic:true}; addItem(c, {name:'Value of the magic pick (glowing ruby: light in darkness)', value:10000}); say(c, `You wield the magic pick (${d} dice; it doubles your Strength adds).`); break; }
      case 'aoVolley': { st.i = num(st.i); st.miss = num(st.miss);
        if(st.pend){ st.pend = false; const x = rollExpr(st.dice), h = hurt(c, x.t); rec('An arrow hits', x.r, 6, 0); say(c, `An arrow hits: ${x.t}, you take ${h} after armor. CON ${c.at.CON}.`); if(checkDeath(c)) return; }
        else { if(!savingRoll(c, st.lvl, st.attr)){ st.miss++; st.pend = true; } if(c.g.over) return; st.i++; if(st.pend){ st.go = false; return; } }
        if(st.i < st.n){ st.go = false; return; } c.g.q.shift(); say(c, `${st.n - st.miss} of ${st.n} arrows dodged.`); break; }
      case 'aoQueen': { c.g.q.shift(); const ok = num(c.g.flags.qroll) === num(c.g.flags.qnum); say(c, ok ? `You rolled ${c.g.flags.qroll}: the queen you picked.` : `You rolled ${c.g.flags.qroll}, but you picked ${c.g.flags.qnum}.`); c.g.q.unshift({t:'goto', to: ok ? '88' : '212'}); break; }
      case 'aoPayFlag': { c.g.q.shift(); c.g.q.unshift({t:'kremm', n:num(c.g.flags[st.k]), then:st.then||[], no:st.no||[]}); break; }
      case 'aoCon3': { if(st.i==null && num(c.at.CON) >= num(c.max && c.max.CON)){ c.g.q.shift(); say(c, 'You are not wounded: no rolls needed for the journey back.'); break; } st.i = num(st.i);
        { const m = margin(c, 3, 'CON'); if(c.g.over) return; if(!m.ok){ c.at.CON = num(c.at.CON) - m.miss; say(c, `You lose ${m.miss} CON. CON ${c.at.CON}.`); if(checkDeath(c)) return; } else say(c, 'You hold up.'); }
        st.i++; if(st.i < 3){ st.go = false; return; } c.g.q.shift(); break; }
      case 'aoHeal': { c.g.q.shift(); const g = Math.min(num(st.n), num(c.max.CON) - num(c.at.CON)); if(g > 0){ c.at.CON = num(c.at.CON) + g; say(c, `You recover ${g} CON. CON ${c.at.CON}.`); } break; }
      case 'aoHeal93': { c.g.q.shift(); const mx = Math.floor(num(c.at.WIZ)/20); c.g.q.unshift({t:'num', q:`Poor Baby: each point of healing costs 20 kremm. How many points (up to ${mx})?`, k:'pb93', min:0, max:mx, btn:'Heal', say:'You heal', then:[{t:'aoHeal93b'}]}); break; }
      case 'aoHeal93b': { c.g.q.shift(); const n = num(c.g.flags.pb93); if(n > 0){ c.at.WIZ = num(c.at.WIZ) - 20*n; c.g.trip.push({a:'WIZ', d:-20*n}); const g = Math.min(n, num(c.max.CON) - num(c.at.CON)); c.at.CON = num(c.at.CON) + g; say(c, `You spend ${20*n} kremm and heal ${g}. CON ${c.at.CON}, WIZ ${c.at.WIZ}.`); }
        const ok = n >= 1 && num(c.at.CON) > num(c.max.CON)/2; say(c, ok ? 'You are fit enough to try to get out of the trap.' : 'Not enough: your CON must be over half its normal value.'); c.g.q.unshift({t:'goto', to: ok ? '130b' : '15b'}); break; }
      case 'aoPearls': { c.g.q.shift(); const n = num(c.g.flags.pearls); if(n) addItem(c, {name:`${n} pearl${n>1?'s':''} (80 gp each)`, value:80*n}); break; }
      case 'aoAddFlag': { c.g.q.shift(); const v = num(c.g.flags[st.k]); for(const a of st.a){ c.at[a] = num(c.at[a]) + v; if(a==='CON') c.max.CON = num(c.max.CON) + v; say(c, `${a} +${v} → ${c.at[a]} (permanent).`); } break; }
      case 'aoWolves': { c.g.q.shift(); if(c.g.flags.wolves==null) c.g.q.unshift({t:'setRoll', d:'1d6+1', k:'wolves0', label:'How many dire wolves (1 die + 1)'}, {t:'aoCopy', from:'wolves0', k:'wolves'}); break; }
      case 'aoCopy': { c.g.q.shift(); c.g.flags[st.k] = c.g.flags[st.from]; break; }
      case 'aoWolfAP': { c.g.q.shift(); const n = num(c.g.flags.wolves0); if(n && !c.g.flags.wolfAP){ c.g.flags.wolfAP = true; c.ap = num(c.ap) + 80*n; say(c, `${n} dire wolves slain: +${80*n} adventure points.`); } break; }
      case 'aoKeepDw': { c.g.q.shift(); c.g.items.forEach(i => { delete i.dw; }); if(c.wpn) delete c.wpn.dw; break; }
      case 'aoStew': { c.g.q.shift(); const a = roll(2), b = roll(3); rec('Strength from the stew', a, 6, 0); rec('Constitution from the stew', b, 6, 0); c.at.ST = num(c.at.ST) + sum(a); c.at.CON = num(c.at.CON) + sum(b); c.max.CON = num(c.max.CON) + sum(b); say(c, `The muck is good for you: ST +${sum(a)}, CON +${sum(b)} (permanent).`); break; }
      case 'aoSRFlag': { c.g.q.shift(); const ok = savingRoll(c, Math.max(1, num(c.g.flags[st.k])), st.attr); c.g.q.unshift(...(ok ? st.pass : st.fail)); break; }
      case 'aoLoseMagic': { c.g.q.shift(); const lost = num(c.gold); c.gold = 0; c.silver = 0; c.copper = 0; c.g.items = c.g.items.filter(it => !(num(it.value) > 0 && !it.weapon) && !(it.weapon && (it.weapon.magic || it.weapon.ench))); if(c.wpn && (c.wpn.magic || c.wpn.ench)){ c.wpn = {n:'Bare hands', d:1, a:0}; } say(c, `King Cyrgon takes all your treasure${lost?` (${lost} gp)`:''} and your magic items.`); break; }
      case 'aoFall': { c.g.q.shift(); const m = margin(c, st.lvl, 'CON'); if(m.ok){ say(c, 'Nothing broke.'); c.g.q.unshift({t:'goto', to:st.made}); break; } const h = 2*m.miss; c.at.CON = num(c.at.CON) - h; say(c, `You break bones: ${h} hits. CON ${c.at.CON}.`); if(checkDeath(c)) return; c.g.q.unshift({t:'goto', to:st.hurt}); break; }
      case 'aoSRs': { st.i = num(st.i); st.nm = num(st.nm); if(!savingRoll(c, st.lvl, st.attr)) st.nm++; if(c.g.over) return; st.i++; if(st.i < st.n){ st.go = false; return; }
        c.g.q.shift(); say(c, `${st.n - st.nm} of ${st.n} made.`); c.g.q.unshift(...(st.nm ? st.miss : st.all)); break; }
      case 'aoAtLeast': { c.g.q.shift(); const v = num(c.gold) + c.g.items.reduce((a,i) => a + num(i.value), 0); if(v < st.gold){ addMoney(c, st.gold - v, 'gp'); say(c, `Your treasure is worth less than ${st.gold} gp, so you take ${st.gold} gp in all.`); } break; }
      case 'aoDiamonds': { c.g.q.shift(); const n = num(c.g.flags.dia251); addItem(c, {name:`${n} diamond${n>1?'s':''} (500 gp each, for Cyrgon)`, value:500*n, dw:true}); break; }
      case 'aoDwGold': { c.g.q.shift(); addItem(c, {name:`${num(c.g.flags[st.k])} gp for the rink and food (for Cyrgon)`, value:num(c.g.flags[st.k]), dw:true}); break; }
      case 'aoRiddle': { c.g.q.shift(); if(num(c.g.flags.riddleN) === 93583555) c.g.flags.riddle = true; break; }
      case 'aoTr10': { c.g.q.shift(); const g0 = num(c.gold), n0 = c.g.items.length; treasure(c); const dg = num(c.gold) - g0; if(dg > 0){ c.gold = num(c.gold) - dg; } const got = c.g.items.slice(n0); got.forEach(i => { i.value = num(i.value) * 10; i.dw = true; i.name += ' (×10, for Cyrgon)'; }); if(dg > 0) addItem(c, {name:`${dg*10} gp from Delight (for Cyrgon)`, value:dg*10, dw:true}); say(c, 'Delight multiplies it by 10.'); break; }
      case 'aoPayUpTo': { c.g.q.shift(); const n = Math.min(num(c.gold), st.n); c.gold = num(c.gold) - n; say(c, `You pay ${n} gp.`); break; }
      case 'aoCakes': { const n = Math.max(1, num(c.g.flags.cakes)); st.i = num(st.i); const L = Math.max(1, T.lvl(c)), pr = rulOf(c, 'm311')==='b', list = pr ? ['ST','IQ','LK','DEX','CHR','SPD'] : ['ST','IQ','LK','DEX','CHR','SPD','WIZ'], sides = pr ? 6 : 7;
        const r = rnd(sides), a = list[r-1], b = num(c.at[a]), v = Math.floor(b / (L + 1)); rec(`Cake ${st.i+1}: which attribute`, [r], sides, 0); c.at[a] = v; if(c.max && c.max[a]!=null) c.max[a] = v; say(c, `Cake ${st.i+1} (${r}): ${a} ${b} → ${v}.`); if(checkDeath(c)) return;
        st.i++; if(st.i < n){ st.go = false; return; } c.g.q.shift(); break; }
      case 'aoAutoLK': { c.g.q.shift(); c.autoLK = num(c.autoLK) + num(c.g.flags.autoLK); say(c, `Your next ${c.autoLK} saving rolls on Luck are made automatically (use them at the first chance).`); break; }
      case 'aoMin7': { c.g.q.shift(); c.min7 = true; break; }
      case 'aoWheel': { c.g.q.shift(); const L = Math.max(1, T.lvl(c)), k = L===1 ? 2 : L, g = num(c.gold); c.gold = g * k; say(c, `You bet ${g} gp and collect ${k} times it: ${c.gold} gp waiting at the Temple of the Money Gods.`); break; }
      case 'aoHela': { c.g.q.shift(); const r = num(c.g.flags.p345); const P = {2:'Once a day, teleport up to 100 miles for 1 kremm', 3:'Magic thrown at you by anyone else dissipates on a 5 or better on 2 dice', 4:'Change at will into any beast or monster and back (MR = the sum of double your attributes)', 5:'Your bare left hand turns non-magical creatures you touch into frogs (MR 2)', 6:'Your touch negates any curse or spell of lower level than you', 7:'Walk on any solid surface, walls and ceilings included', 8:'Fly at will', 9:'Wizard Speech', 10:'Regenerate combat, poison and disease hits equal to your CON each combat turn; to be slain you must take double your CON in one turn', 11:'Incorporeal at will: immune to physical harm, still vulnerable to magic', 12:'Dragon Speech and the Word of Command over dragons'}; addItem(c, {name:`Hela's gift: ${P[r]||'a power'}`, value:0}); break; }
      case 'aoAPFlag': { c.g.q.shift(); const n = num(c.g.flags[st.k]) * (st.mul||1); c.ap = num(c.ap) + n; say(c, `+${n} adventure points.`); break; }
      case 'aoLand': { c.g.q.shift(); if(c.g.flags.flying){ c.g.flags.flying = false; say(c, 'You are on solid ground: the Fly Me spell ends.'); } break; }
      case 'aoDouble': { c.g.q.shift(); const g = num(c.gold); c.gold = g*2; c.g.items.forEach(i => { if(num(i.value) > 0) i.value = num(i.value)*2; }); say(c, `You win: your treasure is doubled (gold ${g} → ${c.gold}).`); break; }
      case 'aoMark': { c.g.q.shift(); if(st.here){ c.g.flags[st.k] = String(c.g.sec); break; } if(c.g.prev && !(st.not||[]).includes(String(c.g.prev))) c.g.flags[st.k] = String(c.g.prev); break; }
      case 'aoBack': { c.g.q.shift(); c.g.q.unshift({t:'goto', to: String(c.g.flags[st.k] || st.def)}); break; }
      /* ---------- Khara Khang's Random Rainbow Maze ---------- */
      case 'aoAddN': { c.g.q.shift(); c.g.flags[st.k] = num(c.g.flags[st.k]) + 1; break; }
      case 'rmTrapFlag': { c.g.q.shift(); c.g.q.unshift({t:'rmTrap', lvl: Math.max(1, num(c.g.flags[st.k])) * (st.mul ? Math.max(1, Math.round(st.mul)) : 1) / 1, mul: st.mul||1}); break; }
      case 'rmTroll': { c.g.q.shift(); const b = num(c.g.flags.rmTrollMR); c.g.flags.rmTrollMR = b ? b + 10 : 60; if(b) say(c, `The troll has regenerated and is 10 higher than last time: monster rating ${c.g.flags.rmTrollMR}.`); break; }
      case 'rmShards': { c.g.q.shift(); const a1 = d6(), a2 = d6(), n = a1 + a2; let tot = 0; for(let i=0;i<n;i++){ tot += sum(roll(100)) * (st.mul||1); } rec('How many diamond shards', [a1, a2], 6, 0); say(c, `${n} shards of diamond, worth ${tot} gp in all (100 dice each).`); addItem(c, {name:`${n} diamond shards`, value:tot}); break; }
      case 'rmShard1': { c.g.q.shift(); const v = sum(roll(100)) * (st.mul||1); c.g.items = c.g.items.filter(i => i.k!=='rmShard'); addItem(c, {name:'Diamond shard from the Jewel-Ogre', value:v}); c.g.flags.rmShard = false; break; }
      case 'rmAgain': { c.g.q.shift(); c.rmRuns = num(c.rmRuns) + 1; say(c, `Next time through, everything in the maze is ${Math.pow(2, c.rmRuns)} times as tough and as rich.`); break; }
      case 'rmTr': { rmTrStep(c, st); if(c.g.over) return; if((st.need && st.need.length) || num(st.left) > 0){ st.go = false; return; } c.g.q.shift(); break; }
      case 'rmTrap': { c.g.q.shift(); const m = margin(c, st.lvl, 'LK'); if(m.ok){ say(c, 'Nothing happens.'); break; } let h = m.fumble ? 10 : m.miss; h *= (st.mul||1); c.at.CON = num(c.at.CON) - h; say(c, `A chunk of the wall flies out and hits you: ${h} hits${m.fumble?' (a fumble: a bloody head wound and a concussion)':''}. CON ${c.at.CON}.`); if(checkDeath(c)) return; break; }
      case 'rmSnakes': { st.i = num(st.i); if(savingRoll(c, st.lvl, 'LK')) say(c, 'You step on a serpent and kill it.'); else if(st.metal) say(c, 'A serpent strikes, but the bite bounces off your metal leg armor.'); else { const r = d6() * (st.mul||1); rec('Snakebite', [r], 6, 0); c.at.CON = num(c.at.CON) - r; say(c, `A serpent bites you: ${r} off your CON. CON ${c.at.CON}.`); if(checkDeath(c)) return; } if(c.g.over) return; st.i++; if(st.i < 3){ st.go = false; return; } c.g.q.shift(); break; }
      /* ---------- Vvvarrr's Qiip ---------- */
      case 'vqCharms': { if(c.g.flags.chRolled && st.n==null){ c.g.q.shift(); break; } st.names = st.names || [];
        if(st.n==null){ c.g.flags.chRolled = true; const n = d6(); rec('How many magical items are left', [n], 6, 0); st.n = n; st.i = 0; say(c, `${n} magical item${n>1?'s are':' is'} left.`); st.go = false; return; }
        if(st.pend){ const pd = st.pend; st.pend = null; if(pd==='pouch'){ const a = d6(), b = d6(), k = a + b; rec('Charges left in the Pouch of Gems', [a, b], 6, 0); c.g.flags.ch_pouch = num(c.g.flags.ch_pouch) + k; st.names.push(`the Pouch of Gems (${k} charges)`); } else { const k = d6(); rec('Charges left', [k], 6, 0); c.g.flags['ch_'+pd] = num(c.g.flags['ch_'+pd]) + k; if(pd==='arm') c.g.flags.ch_armHave = true; if(pd==='cap') c.g.flags.ch_capHave = true; st.names.push(pd==='torque' ? `the Torque of Wizard Speech (${k} charge${k>1?'s':''})` : pd==='arm' ? `the Armband of Power (${k} charge${k>1?'s':''}; worth 600 gp even empty)` : `the Cap of Phantoms (${k} charge${k>1?'s':''}; worth 10 gp even empty)`); } st.i++; }
        else { const r = d6(); rec(`Which charm (${st.i+1} of ${st.n})`, [r], 6, 0);
          if(r===1){ c.g.flags.ch_potion = num(c.g.flags.ch_potion) + 1; st.names.push('a Deluxe Healing Potion'); st.i++; }
          else if(r===3){ c.g.flags.ch_ring = num(c.g.flags.ch_ring) + 2; st.names.push('the Ring of Flight (2 charges)'); st.i++; }
          else { st.pend = {2:'torque', 4:'arm', 5:'cap', 6:'pouch'}[r]; say(c, `${{torque:'The Torque of Wizard Speech', arm:'The Armband of Power', cap:'The Cap of Phantoms', pouch:'The Pouch of Gems'}[st.pend]}: roll for its charges.`); st.go = false; return; } }
        if(st.i < st.n){ st.go = false; return; } c.g.q.shift();
        say(c, `Left in your pack: ${st.names.join(', ')}.`); break; }
      case 'vqPotion': { c.g.q.shift(); if(num(c.g.flags.ch_potion) <= 0) break; c.g.flags.ch_potion--; const r = daro(), n = sum(r); rec('Deluxe Healing Potion', r, 6, 0); c.at.CON = num(c.at.CON) + n; if(num(c.at.CON) > num(c.max.CON)) c.max.CON = num(c.at.CON); say(c, `Liquid fire tasting of emerald: CON +${n} → ${c.at.CON}.`); break; }
      case 'vqGem': { const GT = [['Opal',3,10],['Jet',3,20],['Sapphire',2,50],['Emerald',2,100],['Ruby',4,100],['Diamond',10,100]]; if(st.g==null){ if(num(c.g.flags.ch_pouch) <= 0){ c.g.q.shift(); break; } c.g.flags.ch_pouch--; const r = d6(); rec('Gimmeejool: which gem', [r], 6, 0); st.g = r; say(c, `The pouch gives you ${GT[r-1][0]==='Opal'||GT[r-1][0]==='Emerald'?'an':'a'} ${GT[r-1][0].toLowerCase()}.`); st.go = false; return; } c.g.q.shift(); const G = GT[st.g-1], rr = roll(G[1]), v = sum(rr) * G[2]; rec(`Its value: ${G[1]} dice × ${G[2]}`, rr, 6, 0); addItem(c, {name:`${G[0]} from the Pouch of Gems (pebble after a day)`, value:v, note:'It turns back into a pebble after a single day: anyone you pay with it will want revenge.'}); break; }
      case 'vqUse': { c.g.q.shift(); const k = 'ch_'+st.k; c.g.flags[k] = Math.max(0, num(c.g.flags[k]) - 1); say(c, `${st.name}: ${c.g.flags[k]} charge${c.g.flags[k]===1?'':'s'} left.`); break; }
      case 'vqWM': { c.g.q.shift(); const r = d6(), M = [['Starving wolf',40],['Snow leopard',50],['Mountain bear',60],["G'narrff",80],['Throggle',100],['Shnyrkk',120]][r-1], seen = num(c.g.flags['wm'+r]); c.g.flags['wm'+r] = seen + 1; const mr = M[1] + 4*seen; rec('Wandering monster', [r], 6, 0); say(c, `Wandering monster: ${M[0]}, monster rating ${mr}${seen?` (${4*seen} more than the last one)`:''}.`); c.g.q.unshift({t:'fight', name:M[0], mr, win:st.win||[], noFlee:true}); break; }
      case 'vqFall': { c.g.q.shift(); const m = num(c.g.flags.vqMiss), fum = !!c.g.flags.vqFum; if(fum){ c.at.CON = num(c.at.CON) - 3; const r = d6(); c.at.IQ = num(c.at.IQ) - r; c.g.trip.push({a:'IQ', d:-r}); rec('Concussion', [r], 6, 0); say(c, `A fumble: 3 hits and a concussion, IQ -${r} for the rest of the adventure. CON ${c.at.CON}, IQ ${c.at.IQ}.`); if(num(c.at.IQ) <= 3){ say(c, 'With your IQ at 3 or less, you cannot survive in this harsh country.'); return finish(c, 'dead'); } } else { c.at.CON = num(c.at.CON) - m; say(c, `You fall: ${m} hits. CON ${c.at.CON}.`); } if(checkDeath(c)) return; break; }
      case 'vqClimb': { const L = num(c.g.flags.dots14); st.miss = num(st.miss); const at = st.second ? 'DEX' : 'ST'; const a = srDo(c, L, at); if(!a.ok){ const m = Math.max(1, a.need - a.tot), fu = !!a.fumble || (a.dice && a.dice.length===2 && a.dice[0]+a.dice[1]===3); if(!st.miss){ st.miss = m; st.fum = fu; } else st.miss = Math.max(st.miss, m); } if(c.g.over) return; if(!st.second){ st.second = true; st.go = false; return; } c.g.q.shift(); c.g.flags.vqMiss = st.miss; c.g.flags.vqFum = !!st.fum; c.g.q.unshift({t:'goto', to: st.miss ? '23' : '22'}); break; }
      case 'vqVotes': { st.L = num(st.L) || 1; st.yes = num(st.yes); if(srDo(c, st.L, st.attr || 'CHR').ok){ st.yes++; say(c, `Yeti ${st.L} votes for you.`); } else say(c, `Yeti ${st.L} votes against you.`); if(c.g.over) return; st.L++; if(st.L <= 7){ st.go = false; return; } c.g.q.shift(); const yes = st.yes; say(c, `${yes} of the 7 yetis vote for you.`); c.g.q.unshift({t:'goto', to: yes===0 ? '46' : yes >= 4 ? '48' : '47'}); break; }
      case 'vqDots': { c.g.q.shift(); const n = num(c.g.flags.dots14); const to = n % 3 === 0 ? '11' : n > 5 ? '8' : '14'; say(c, n % 3 === 0 ? `${n} dots: it is getting dark, time to rest.` : n > 5 ? `${n} dots: you look for the cave.` : `${n} dots: you keep climbing.`); c.g.q.unshift({t:'goto', to}); break; }
      case 'vqD6SR': { if(st.L==null){ const L = d6(); rec('The level of the saving roll', [L], 6, 0); st.L = L; say(c, `A level ${L} saving roll on ${st.attr}.`); st.go = false; return; } c.g.q.shift(); c.g.q.unshift(...(savingRoll(c, st.L, st.attr) ? st.pass : st.fail)); break; }
      /* ---------- Elven Lords ---------- */
      case 'mrAdjFlag': { c.g.q.shift(); const a = num(c.g.flags.mrAdj); if(a){ const v = Math.max(1, num(c.g.flags[st.k]) + a); say(c, `The fortune stones: its rating is ${a>0?'+':''}${a}, so ${v}.`); c.g.flags[st.k] = v; } break; }
      case 'aoSub': { c.g.q.shift(); c.g.flags[st.k] = Math.max(1, num(st.from) - num(c.g.flags[st.minus])); say(c, `It has ${c.g.flags[st.k]} left.`); break; }
      case 'aoSubHalf': { c.g.q.shift(); const d = Math.floor(num(c.g.flags[st.k]) * (st.frac||0.5)), b = num(c.at[st.a]); c.at[st.a] = Math.max(1, b - d); say(c, `${st.a} ${b} → ${c.at[st.a]} (permanent).`); break; }
      case 'aoCopyMinus': { c.g.q.shift(); c.g.flags[st.k] = num(c.g.flags[st.from]) - num(st.minus); break; }
      case 'aoSpyPay': { c.g.q.shift(); const n = num(c.g.flags.deadSpies)*2500 + num(c.g.flags.liveSpies)*1000; if(n){ addMoney(c, n, 'gp'); say(c, `+${n} gp for the spies.`); } break; }
      case 'marginOwn': { c.g.q.shift(); const n = num(c.g.flags._lastMiss); if(n){ c.at[st.attr||'CON'] = num(c.at[st.attr||'CON']) - n; say(c, `You take ${n} hits. CON ${c.at.CON}.`); if(checkDeath(c)) return; } break; }
      case 'aoItemFlag': { c.g.q.shift(); addItem(c, {name:st.name, value:num(c.g.flags[st.k])}); break; }
      case 'elNoteFlag': { c.g.q.shift(); c.g.q.unshift({t:'elNote', x:st.x.replace('%', String(c.g.flags[st.k]||''))}); break; }
      case 'aoGoldFlag': { c.g.q.shift(); const n = num(c.g.flags[st.k]) * (st.mul||1); if(n){ addMoney(c, n, 'gp'); say(c, `+${n} gp.`); } break; }
      case 'aoHalfDown': { c.g.q.shift(); c.g.flags[st.k] = Math.floor(num(c.g.flags[st.k])/2); say(c, `Half of it: ${c.g.flags[st.k]}.`); break; }
      case 'aoHalfUp': { c.g.q.shift(); c.g.flags[st.k] = Math.ceil(num(c.g.flags[st.k])/2); say(c, `That is ${c.g.flags[st.k]}.`); break; }
      case 'aoBolts': { const n = num(c.g.flags[st.k]); st.i = num(st.i); if(st.i >= n){ c.g.q.shift(); break; } const r = roll(st.dice||3), h = hurt(c, sum(r)); rec(`Crossbow bolt ${st.i+1} of ${n}`, r, 6, 0); say(c, `Bolt ${st.i+1} hits: ${sum(r)}, you take ${h}. CON ${c.at.CON}.`); if(checkDeath(c)) return; st.i++; if(st.i < n){ st.go = false; return; } c.g.q.shift(); break; }
      case 'aoMarginSR': { c.g.q.shift(); const m = margin(c, st.lvl, st.attr); if(m.ok){ c.g.q.unshift(...(st.pass||[])); break; } c.at.CON = num(c.at.CON) - m.miss; say(c, `You take ${m.miss} hits. CON ${c.at.CON}.`); if(checkDeath(c)) return; c.g.q.unshift(...(st.fail||[])); break; }
      case 'aoSRLv': { c.g.q.shift(); const L = Math.max(1, num(st.base) - T.lvl(c)); c.g.q.unshift(...(savingRoll(c, L, st.attr) ? st.pass : st.fail)); break; }
      case 'aoMulLast': { c.g.q.shift(); const n = num(c.g.flags._lastMoney); if(n){ const extra = n * (st.mul - 1); addMoney(c, extra, 'gp'); say(c, `× ${st.mul}: ${n*st.mul} gp in all.`); } break; }
      case 'aoBribe': { c.g.q.shift(); const L = Math.max(1, 10 - Math.floor(num(c.g.flags[st.k])/100)); say(c, `A L${L} saving roll on Luck.`); c.g.q.unshift(...(num(c.g.flags[st.k]) > 0 && savingRoll(c, L, 'LK') ? st.pass : st.fail)); break; }
      case 'aoDropOne': { c.g.q.shift(); const it = c.g.items.find(i => !i.gadget); if(it){ c.g.items = c.g.items.filter(i => i!==it); say(c, `You let go of your ${it.name}.`); } else if(c.wpn && c.wpn.n!=='Bare hands'){ say(c, `You let go of your ${c.wpn.n}.`); c.wpn = {n:'Bare hands', d:1, a:0}; } else if(num(c.gold) >= 10){ c.gold = num(c.gold) - 10; say(c, 'You let 10 gp worth of coin go.'); } break; }
      case 'aoMissTo': { c.g.q.shift(); c.g.flags[st.k] = st.fromBy ? Math.max(1, -num(c.g.flags.elBy)) : num(c.g.flags._lastMiss); break; }
      case 'aoLootFlag': { c.g.q.shift(); const n = num(c.g.flags[st.k]) * (st.mul||1); if(num(c.at.CON) <= 0) break; const g = Math.min(num(c.gold), n); c.gold = num(c.gold) - g; say(c, `They loot you for ${n} gp worth${g < n ? ' (taking what gold you have, and gear for the rest)' : ''}.`); break; }
      case 'aoSRvs': { c.g.q.shift(); const target = st.armorLv ? 30 + num(c.arm && c.arm.h) + num(c.sh && c.sh.h) : num(c.g.flags[st.k]); const r = daro(), v = num(c.at[st.attr]), tot = sum(r) + v, fum = r.length===2 && r[0]+r[1]===3, ok = !fum && tot >= target; rec(`A saving roll on ${st.attr} against ${target}`, r, 6, v, ok ? 'Made it' : 'Missed'); say(c, `${st.attr} roll: ${tot} against ${target}. ${ok?'Made it':'Missed'}.`); c.g.q.unshift(...(ok ? st.pass : st.fail)); break; }
      case 'aoKitCost': { c.g.q.shift(); const n = Math.max(1, num(c.g.flags.miss217)), r = roll(n); rec('The starter kit', r, 6, 0); c.g.flags.kit206 = sum(r); say(c, `The starter kit costs ${sum(r)} gp.`); break; }

      case 'elNote': { c.g.q.shift(); const line = `Elven Lords: ${st.x}`; c.notes = (c.notes ? c.notes + '\n' : '') + line; say(c, `Written on your character sheet: ${st.x}`); break; }
      case 'aoBow': { c.g.q.shift(); addItem(c, {name:`Black bow chased with gold (${Math.max(1,num(c.g.flags.bow252))} dice)`, value:0, weapon:{n:'Black bow', d:Math.max(1,num(c.g.flags.bow252)), a:0, magic:true}, note:'For any shot, roll 2 dice: add them to your damage or to your DEX for the targeting roll.'}); break; }
      case 'elWinInit': { c.g.q.shift(); const n = Math.max(1, num(c.g.flags.winO)); c.g.cust = {fn:'elWindlass', w:100, orcs:Array.from({length:n}, () => 16), turn:0, max:Math.max(1, num(c.g.flags.winR))}; say(c, `${n} orc troopers (MR 16) come down the stairs; you have ${c.g.cust.max} round${c.g.cust.max>1?'s':''}.`); break; }
      case 'elSRby': { c.g.q.shift(); const x = srDo(c, st.lvl, st.attr), by = num(x.tot) - num(x.need); let to = st.fail; if(x.ok){ for(const [min, t] of st.by){ if(by >= min){ to = t; break; } } } c.g.flags.elBy = x.ok ? by : -(num(x.need) - num(x.tot)); c.g.q.unshift({t:'goto', to:String(to)}); break; }
      case 'elSRseq': { if(st.i==null){ st.i = 0; st.L = st.lvl; } const m = margin(c, st.L, st.attr); if(!m.ok){ c.at.CON = num(c.at.CON) - m.miss; say(c, `You take ${m.miss}. CON ${c.at.CON}.`); if(checkDeath(c)) return; if(st.incOnMiss) st.L++; } else if(st.incAlways) st.L++; if(c.g.over) return; st.i++; if(st.i < st.n){ st.go = false; return; } c.g.q.shift(); break; }
      case 'elTorture': { if(st.L==null){ st.L = Math.max(1, T.lvl(c)); st.miss = 0; st.took = 0; } const m = margin(c, st.L, 'CON'); if(!m.ok){ st.miss++; st.took += m.miss; c.at.CON = num(c.at.CON) - m.miss; say(c, `Torture: you take ${m.miss}. CON ${c.at.CON}.`); if(checkDeath(c)) return; } else say(c, `You hold out at level ${st.L}.`); if(c.g.over) return; st.L++; if(st.miss < 3 && st.L < 60){ st.go = false; return; } c.g.q.shift(); c.g.flags.tortureHits = st.took; say(c, `You missed 3 rolls: they believe you. You took ${st.took} hits in all.`); break; }
      case 'elRats': { const L = Math.max(1, num(c.g.flags.ratLv)); st.took = num(st.took); st.n = num(st.n) + 1; if(savingRoll(c, L, 'DEX')){ say(c, 'You wriggle free of your bonds.'); c.g.q.shift(); c.g.flags.ratHits = st.took; break; } if(c.g.over) return; st.took += 10; c.at.CON = num(c.at.CON) - 10; say(c, `The rats bite: 10 off your CON. CON ${c.at.CON}.`); if(checkDeath(c)) return; c.g.flags.ratHits = st.took; if(st.n < 80){ st.go = false; return; } c.g.q.shift(); break; }
      case 'elAPflag': { c.g.q.shift(); break; }
      case 'el47': { if(st.g==null){ st.g = 4000; st.i = 1; } const i = st.i; if(!savingRoll(c, 2, 'LK')){ st.g = Math.max(0, st.g - i*1000); say(c, `Roll ${i}: Marek's people take ${i*1000} gp.`); } else say(c, `Roll ${i}: the thousand is safe.`); if(c.g.over) return; st.i++; if(st.i <= 4){ st.go = false; return; } c.g.q.shift(); addMoney(c, st.g, 'gp'); say(c, `You keep ${st.g} gp.`); break; }
      case 'el56': { c.g.q.shift(); const r = d6() + d6(), T105 = {2:194,3:157,4:91,5:184,6:197,7:210,8:223,9:236,10:249,11:165,12:240}, n = T105[r]*10; rec('Your reward (the table in 105)', [], 6, r); addMoney(c, Math.floor(n/100), 'gp'); addMoney(c, n % 100, 'sp'); say(c, `Paragraph ${T105[r]} with a zero added: ${Math.floor(n/100)} gold and ${n%100} silver.`); break; }
      case 'elTreb': { const lk = Math.max(0, num(c.at.LK) - 12); if(st.shots==null){ const a = d6(), b2 = d6(), turns = a + b2; rec('Turns before the ship reaches the fleet', [a, b2], 6, 0); st.shots = Math.floor(turns/2); st.i = 0; st.tot = 0; say(c, `${turns} turns: ${st.shots} fireball${st.shots===1?'':'s'} before it reaches the fleet.`); if(st.shots > 0){ st.go = false; return; } } else { const r = roll(6); rec(`Fireball ${st.i+1}`, r, 6, lk); st.tot += sum(r) + lk; st.i++; say(c, `Fireball ${st.i}: ${sum(r)} + ${lk} Luck adds. ${st.tot} of the warship's 200.`); if(st.i < st.shots && st.tot < 200){ st.go = false; return; } } c.g.q.shift(); c.g.q.unshift({t:'goto', to: st.tot >= 200 ? '215' : '191'}); break; }
      case 'el196': { if(st.left==null){ const m = margin(c, 3, 'LK'); if(m.ok){ c.g.flags.half196 = false; c.g.q.shift(); break; } c.at.CON = num(c.at.CON) - m.miss; say(c, `You take ${m.miss}. CON ${c.at.CON}. ${m.miss} more Luck rolls.`); if(checkDeath(c)) return; st.left = m.miss; if(st.left > 0){ st.go = false; return; } } else { const k = margin(c, 3, 'LK'); if(!k.ok){ c.at.CON = num(c.at.CON) - k.miss; say(c, `You take ${k.miss}. CON ${c.at.CON}.`); if(checkDeath(c)) return; } st.left--; if(st.left > 0){ st.go = false; return; } } c.g.q.shift(); c.g.flags.half196 = true; break; }
      case 'elWrestle': { c.g.q.shift(); c.g.cust = {fn:'elWrestle', you:num(c.at.ST), him:20, turn:0}; break; }
      case 'aoPerSR': { const n = num(c.g.flags[st.k]); if(!n){ c.g.q.shift(); say(c, 'None to search.'); break; } st.i = num(st.i); st.got = num(st.got);
        if(savingRoll(c, st.lvl, st.attr)){ st.got++; if(st.each==='jewel') jewel(c); else treasure(c); } if(c.g.over) return; st.i++; if(st.i < n){ st.go = false; return; }
        c.g.q.shift(); say(c, `${st.got} of ${n} rolls found something.`); break; }
      case 'aoGiveJewel': { c.g.q.shift(); const js = c.g.items.filter(i => !i.weapon && /jewel|gem|diamond|ruby|emerald|pearl|opal|sapphire|topaz|stone/i.test(i.name)).sort((a,b) => num(b.value) - num(a.value)); if(js[0]){ c.g.items = c.g.items.filter(i => i!==js[0]); say(c, `You give the king your ${js[0].name}.`); } break; }
      case 'aoWpnSet': { c.g.q.shift(); if(c.wpn && c.wpn.n!=='Bare hands'){ Object.assign(c.wpn, st.set); if(st.rename) c.wpn.n = c.wpn.n + st.rename; say(c, `Your ${c.wpn.n}: ${st.say}`); } break; }
      case 'aoStar': { c.g.q.shift(); const L = api.shared('aodStar'); if(L.includes(st.k)){ say(c, 'This paragraph is starred: someone has already taken what was here.'); c.g.q.unshift(...(st.none||[])); } else { if(st.mark!==false){ L.push(st.k); api.saveShared(); } c.g.q.unshift(...(st.then||[])); } break; }
      case 'aoRead4': { c.g.q.shift(); const L = api.shared('aod4'); const before = L.length; L.push(Date.now()); api.saveShared(); c.g.q.unshift(...(before >= 1 ? (st.again||[]) : (st.first||[]))); break; }
      case 'aoRestore': { c.g.q.shift(); for(const k of ATTRS(c)){ if(c.max && c.max[k]!=null && num(c.at[k]) < num(c.max[k])) c.at[k] = num(c.max[k]); } if(num(c.at.CON) < num(c.max.CON)) c.at.CON = num(c.max.CON); if(c.max && c.max.WIZ!=null) c.at.WIZ = Math.max(num(c.at.WIZ), num(c.max.WIZ)); c.g.trip = []; c.g.deathTo = false; say(c, 'You are completely healed and your attributes are fully restored.'); break; }
      case 'aoKill': { c.g.q.shift(); const n = Math.min(num(c.g.flags[st.k]), Math.floor(num(c.g.flags[st.dmg||'aoDmg']) / (st.per||80))); c.g.flags[st.k] = num(c.g.flags[st.k]) - n; c.g.flags[st.slain||'aoSlain'] = num(c.g.flags[st.slain||'aoSlain']) + n; say(c, n ? `Your magic kills ${n} ${n>1?st.plural||'of them':st.one||'of them'}; ${c.g.flags[st.k]} left.` : `Not enough to kill one (you need ${st.per||80} hits).`); break; }
      case 'aoAttrMul': { c.g.q.shift(); for(const a of st.a){ const b = num(c.at[a]); let v = st.op==='div' ? Math.floor(b / num(c.g.flags[st.byFlag]||st.v)) : Math.floor(b * st.v); if(st.min!=null) v = Math.max(st.min, v); c.at[a] = v; if(c.max && c.max[a]!=null && st.perm!==false){ c.max[a] = a==='CON' ? Math.max(1, Math.floor(num(c.max[a]) * (st.op==='div' ? 1/num(c.g.flags[st.byFlag]||st.v) : st.v))) : v; } say(c, `${a} ${b} → ${v}${st.perm===false?'':' (permanent)'}.`); if(st.lock) c.g.flags['lock'+a] = true; } if(checkDeath(c)) return; break; }
      case 'aoAttrRand': { c.g.q.shift(); const list = st.list, r = rnd(list.length), a = list[r-1]; rec(st.label || 'Which attribute', [r], list.length, 0); c.g.flags[st.k||'aoAttr'] = a; say(c, `${st.label || 'Attribute'}: ${r} → ${a}.`); if(st.then) c.g.q.unshift(...st.then(a)); break; }
      case 'aoBy': { c.g.q.shift(); const a = c.g.flags[st.k||'aoAttr'], b = num(c.at[a]), L = Math.max(1, T.lvl(c)); let v = b; if(st.op==='divLv1') v = Math.floor(b / (L + 1)); if(st.op==='mulLv') v = b * (L===1 ? 2 : L); c.at[a] = v; if(c.max && c.max[a]!=null) c.max[a] = a==='CON' ? Math.max(1, Math.floor(num(c.max[a]) * v / Math.max(1,b))) : v; say(c, `${a} ${b} → ${v}.`); if(checkDeath(c)) return; break; }
      case 'aoLimit': { st.i = num(st.i); const L = Math.max(1, T.lvl(c)); { const a = st.a[st.i]; const x = srDo(c, L, a), need = x.need!=null ? x.need : 15 + 5*L, d = Math.abs(num(x.tot) - need); const b = num(c.at[a]); const v = x.ok ? b + d : b - d; c.at[a] = v; if(c.max && c.max[a]!=null) c.max[a] = a==='CON' ? Math.max(num(c.max[a]) + (v - b), 1) : v; say(c, `${a} ${b} → ${v}.`); if(v <= 0 && a!=='CHR'){ say(c, `${a} has fallen to ${v}.`); return finish(c, 'dead'); } } st.i++; if(st.i < st.a.length){ st.go = false; return; } c.g.q.shift(); break; }
      case 'aoFoolsGold': { c.g.q.shift(); const g = num(c.gold); c.silver = num(c.silver) + g; c.gold = 0; let n = 0; for(const it of c.g.items){ if(!it.weapon && !it.gadget && num(it.value) > 0 && /jewel|gem|diamond|ruby|emerald|pearl|opal|sapphire|stone/i.test(it.name)){ it.name = it.name + ' (glass)'; it.value = 0; n++; } } say(c, `Your ${g} gold pieces are now silver${n?`, and ${n} jewel${n>1?'s are':' is'} now glass`:''}.`); break; }
      case 'initFlag': c.g.q.shift(); if(c.g.flags[st.k]==null) c.g.flags[st.k] = st.v; break;
      case 'wmfight': if(st.r) return startWM(c, st); return;
      case 'fight': if(!st.live) startBookFight(c, st); return;
      case 'custom': if((st.fn==='octopus'||st.fn==='buffalo') && !c.g.cust) CUSTOM[st.fn](c); return;
      default: noteExits(c); return; /* needs the player */
    }
  }
  noteExits(c);
}
function noteExits(c){ const st = c.g && c.g.q[0]; if(!st || st.t!=='go' || !c.g.sec) return; const M = mapOf(c, c.g.book); M.x = M.x || {}; M.x[c.g.sec] = st.o.map(([l,id])=>[l, id, dirOf(l)]); }

/* ---------- spells: level and cost come from the hero's ruleset (rules.js) ---------- */
const SPELLS = {
  TTYF:{n:'Take That You Fiend', atk:'iq'}, WOW:{n:'Will-o-the-Wisp'}, OTII:{n:'Oh There It Is'},
  OMNI:{n:'Omnipotent Eye'}, HH:{n:'Hidey Hole'}, CE:{n:'Cateyes'},
  CF:{n:'Curses Foiled'}, SY:{n:'Slush Yuck'}, BP:{n:'Blasting Power', atk:'lvl'}, FP:{n:'Freeze Pleeze', atk:'lvl'}, FLY:{n:'Fly Me'},
  SMOG:{n:'Smog'}, PP:{n:'Protective Pentagram'}, MP:{n:'Mind Pox'}, HTP:{n:'Hold That Pose'}, KK:{n:'Knock Knock'}, OGA:{n:'Oh Go Away'}, PB:{n:'Poor Baby'}
};
const perk = (c, k) => (c.perks||[]).includes(k);
const spellStat = c => T.stat(c);
const spellCost = (c, k) => { if(!SPELLS[k] || !T.spellTable(c)[k]) return 99; let n = T.spellCost(c, k); if(perk(c,'necklace')) n = Math.ceil(n/2); if(c.g && (c.g.items||[]).some(i => i.k==='easyring')) n = Math.max(1, n - 2); return n; };
const knows = (c, k) => (c.spells||[]).includes(k) && !!T.spellTable(c)[k];
const heavyBlock = c => T.R(c).id==='7' && T.isWiz(c) && num(c.wpn && c.wpn.d) > 2;
const canCast = (c, k) => knows(c,k) && !c.g.flags.noMagic && !(book(c).rules.noMinor && T.spellLvl(c,k)<=1) && !heavyBlock(c) && num(c.at[spellStat(c)]) > spellCost(c,k) - (spellStat(c)==='WIZ' ? 1 : 0);
const castable = c => (c.spells||[]).filter(k => canCast(c,k));
const costLabel = (c, k) => `${spellCost(c,k)} ${spellStat(c)}`;
function payCast(c, k){
  const n = spellCost(c,k), a = spellStat(c), b = num(c.at[a]); c.at[a] = b - n; c.g.trip.push({a, d:-n}); c.g.spell = k;
  const ap = n * T.R(c).spellAP; c.ap = num(c.ap) + ap;
  say(c, `You cast ${SPELLS[k].n} (${n} ${a}; ${a} now ${c.at[a]}). +${ap} AP.`);
  if(T.R(c).castSR){ const x = srDo(c, T.spellLvl(c,k), 'IQ'); if(!x.ok){ say(c, `The spell fizzles: 7th-edition casters must make a saving roll on IQ at the spell's level.`); return false; } }
  return true;
}
function spellDamage(c, k){
  const s = SPELLS[k]; if(!s || !s.atk) return 0;
  if(s.atk==='iq'){ const n = num(c.at.IQ); rec(`${s.n}: your IQ in hits`, [], 6, n); return n; }
  const a = T.R(c).id==='1' ? 0 : ttAdds(c), r = roll(T.lvl(c)), n = sum(r) + a; rec(`${s.n}: ${r.length} ${r.length===1?'die':'dice'}${a?' + your adds':''}`, r, 6, a); return Math.max(0, n);
}
const hasKit = (c, k) => (c.kit||[]).includes(k);
const isType = (c, t) => String(c.type||'').toLowerCase().includes(t);
const wpnLarge = c => { const w = c.wpn||{}; return !!w.n && w.n!=='Bare hands' && !/dagger|dirk|knife|kukri|sax/i.test(w.n) && num(w.d)>=2; };
/* rulings the engine adds to every book that needs them, on top of the book's own */
const ENGINE_RUL = {trapArm:{k:'trapArm', q:'Armor against hits outside a fight (a trap, a fall, a blow you could not fight back), where the book says only "take N hits"', a:'Armor counts at its face value: a warrior does not double it', b:'Armor counts as it does in combat, doubled for a warrior', why:'The rulebooks only describe armor in combat. The Deluxe rulebook\'s own trap example says armor stops as many hits as it is rated for but warriors don\'t get double protection, and the solo Abyss doubles warrior armor only "so long as not a surprise attack or trap". Where a book says armor does or does not help, the guide follows the book.'}};
const usesTrapArm = bk => { if(!bk) return false; if(bk._trapArm!=null) return bk._trapArm; const txt = JSON.stringify(bk.S||{}); return (bk._trapArm = /"t":"hits(Per)?"[^{}]*"armor":true|"armor":true[^{}]*"t":"hits(Per)?"/.test(txt)); };
const rulList = c => { const bk = book(c) || {}; const R = (bk.rulings || []).slice(); if(usesTrapArm(bk) && !R.some(x => x.k==='trapArm')) R.push(ENGINE_RUL.trapArm); return R; };
const rulOf = (c, k) => { const r = rulList(c).find(x => x.k===k); if(!r) return 'a'; return ((c.g||{}).rul||{})[k] || 'a'; };
/* armor outside a fight, by the trapArm ruling: face value unless the reader chose combat rules */
const trapArmor = c => { const a = armor(c); if(rulOf(c, 'trapArm')==='b') return a; const m = T.armMul(c); if(m===1) return a; const base = (num(c.arm && c.arm.h) + num(c.sh && c.sh.h)); return a - base + Math.floor(base / m); };
function rulingsPanel(c){ const R = rulList(c); if(!R.length) return '';
  return `<details class="grul"><summary>Rulings (${R.length}): where the book can be read two ways</summary>${R.map(r => { const v = rulOf(c, r.k);
    return `<div class="grrow"><p class="grq"><b>${esc(r.q)}</b></p>${r.why?`<p class="hint">${esc(r.why)}</p>`:''}<div class="grch">${[['a', r.a], ['b', r.b]].map(([w, t]) => `<button class="${v===w?'on':''}" data-a="grule" data-v="${esc(r.k)}" data-w="${w}" aria-pressed="${v===w}"><span>${v===w?'<b class="grpick">In use</b> ':''}${esc(t)}</span></button>`).join('')}</div></div>`; }).join('')}</details>`; }
function test(c, t){
  let m;
  { const bt = book(c).test; if(bt){ const r = bt(c, t); if(r !== undefined) return r; } }
  if((m = t.match(/^(ST|IQ|LK|CON|DEX|CHR|SPD|WIZ)(<=|>=|<|>|=)(\d+)$/))){ const v = num(c.at[m[1]]), n = +m[3]; return m[2]==='<='?v<=n:m[2]==='>='?v>=n:m[2]==='<'?v<n:m[2]==='>'?v>n:v===n; }
  if((m = t.match(/^tal:([\w/]+)$/))) return m[1].split('/').some(k => c.tal && num(c.tal[k]) > 0);
  if((m = t.match(/^flag:(\w+)(>|<|>=|<=)?(\d+)?$/))){ const v = num(c.g.flags[m[1]]); if(!m[2]) return !!c.g.flags[m[1]]; const n = +m[3]; return m[2]==='>'?v>n:m[2]==='<'?v<n:m[2]==='>='?v>=n:v<=n; }
  /* people who look vaguely human; any other kin is a monster type */
  if(t==='humanish') return /^(human|dwarf|elf|half|hobb|fairy|leprechaun|wood|sea)/i.test(String(c.kin||'Human'));
  if((m = t.match(/^kin:(\w+)$/))) return String(c.kin||'Human').toLowerCase().startsWith(m[1].toLowerCase());
  if((m = t.match(/^item:(\w+)$/))) return hasItem(c, m[1]);
  if((m = t.match(/^dis:([\w|]+)$/))) return !!(c.g && c.g.dis && m[1].split('|').some(k => c.g.dis[k]));
  if((m = t.match(/^ed:(\w+)$/))) return String(T.R(c).id)===m[1];
  if((m = t.match(/^goldFlag:(\w+)$/))) return num(c.gold) >= num(c.g.flags[m[1]]);
  if(t==='hasFinds') return !!(c.g && c.g.items && c.g.items.length);
  if(t==='wounded') return num(c.at.CON) < num(c.max && c.max.CON);
  if(t==='naked') return !c.wpn || c.wpn.n==='Bare hands';
  if((m = t.match(/^spell:(\w+)$/))) return canCast(c, m[1]);
  if((m = t.match(/^gold>=(\d+)$/))) return num(c.gold) >= +m[1];
  if(t[0]==='!') return !test(c, t.slice(1));
  if(t.startsWith('any:')) return t.slice(4).split('|').some(x => test(c, x));
  if(t.startsWith('note:')) return String(c.notes||'').includes(t.slice(5));
  if(t.startsWith('all:')) return t.slice(4).split('|').every(x => test(c, x));
  if((m = t.match(/^prev:(\w+)$/))) return c.g.prev===m[1];
  if((m = t.match(/^rul:(\w+):([ab])$/))) return rulOf(c, m[1])===m[2];
  if((m = t.match(/^kit:(\w+)$/))) return hasKit(c, m[1]);
  if((m = t.match(/^perk:(\w+)$/))) return perk(c, m[1]);
  if((m = t.match(/^jewel:(\w+)$/))) return c.g.lastJewel===m[1];
  if((m = t.match(/^sum:([A-Z+]+)(>|>=)(\d+)$/))){ const v = m[1].split('+').reduce((a,k)=>a+num(c.at[k]),0); return m[2]==='>' ? v > +m[3] : v >= +m[3]; }
  if((m = t.match(/^lvl(>=|<)(\d+)$/))) return m[1]==='>=' ? T.lvl(c) >= +m[2] : T.lvl(c) < +m[2];
  if(t==='tiger') return /tiger/i.test(String(c.kin||'')) || perk(c,'mantiger');
  if(t==='bow') return /bow/i.test(c.wpn && c.wpn.n || '') || c.g.items.some(i => i.weapon && /bow/i.test(i.weapon.n||''));
  if(t==='bladed') return !!(c.wpn && c.wpn.n!=='Bare hands' && !/club|mace|hammer|staff|flail|morningstar|bow|sling|natural|bare|fist|gauntlet/i.test(c.wpn.n||''));
  if(t==='diamondHand') return /diamond hand/i.test(c.wpn && c.wpn.n || '') || c.g.items.some(i => i.weapon && /diamond hand/i.test(i.weapon.n||''));
  if(t==='orc') return /orc/i.test(String(c.kin||''));
  if(t==='missile') return !!akMissileWpnTest(c);
  if(t==='big') return /ogre|troll|giant/i.test(String(c.kin||''));
  if(t==='huge') return /troll|giant/i.test(String(c.kin||''));
  if(t==='human') return /human/i.test(String(c.kin||'Human'));
  if(t==='enchWpn') return !!(c.wpn && c.wpn.n!=='Bare hands' && (c.wpn.magic || c.wpn.ench || c.g.mods.zap || num(c.g.mods.wMulTurns) > 0 || (c.g.akBuy && c.g.akBuy.za) || (c.g.akMag && c.g.akMag.za) || akWMul(c) > 1));
  if(t==='silverWpn') return !!(c.wpn && (c.wpn.magic || c.wpn.ench || c.g.mods.zap || /silver/i.test(c.wpn.n||'')));
  if(t==='akDown') return akAllDown(c);
  if(t==='akWounded') return !!c.g.akf && c.g.akf.foes.some(x => num(x.mr) < num(x.mr0));
  if(t==='akHitYou') return !!c.g.akHits;
  if(t==='disabled') return num(c.at.CON) <= 5;
  if(t==='dagger') return isDagger(c.wpn) || c.g.items.some(i => i.weapon && isDagger(i.weapon));
  if(t==='plate') return /^plate/i.test(c.arm && c.arm.n || '');
  if(t==='armorMail') return /^(mail|lamellar|scale|ring-joined)/i.test(c.arm && c.arm.n || '');
  if(t==='armorOn') return !!(c.arm && num(c.arm.h) > 0);
  if(t==='weapon') return !!(c.wpn && c.wpn.n!=='Bare hands');
  if(t==='kris') return /kris/i.test(c.wpn && c.wpn.n || '') || c.g.items.some(i => /kris/i.test((i.weapon && i.weapon.n) || i.name || ''));
  if((m = t.match(/^akMR<=(\d+)$/))) return !!c.g.akf && c.g.akf.foes.every(x => num(x.mr) <= +m[1]);
  if((m = t.match(/^akCON<=(\d+)$/))) return !!c.g.akf && c.g.akf.foes.every(x => num(x.mr) <= +m[1]);
  if((m = t.match(/^akfight:(\d+)$/))) return num(akRec(c).fights) + 1 === +m[1];
  if((m = t.match(/^akfights>=(\d+)$/))) return num(akRec(c).fights) >= +m[1];
  if((m = t.match(/^akwins>=(\d+)$/))) return num(akRec(c).wins) >= +m[1];
  if((m = t.match(/^akfoe:(\w+)$/))) return !!c.g.akf && c.g.akf.type===m[1];
  if((m = t.match(/^akfoe(ST|IQ|LK|CON|DEX|CHR|WIZ|SPD)(<=|>=|<|>)(\d+)$/))){ const x = c.g.akf && c.g.akf.foes[0]; const v = num(x && x.at && x.at[m[1]]), n = +m[3]; return m[2]==='<='?v<=n:m[2]==='>='?v>=n:m[2]==='<'?v<n:v>n; }
  if((m = t.match(/^pregen:(.+)$/))) return c.pregen===m[1];
  if((m = t.match(/^eq:(\w+)=(\w+)$/))) return String(c.g.flags[m[1]])===m[2];
  /* Agent of Death: a spell at the book's own kremm cost; spells the app knows must be ones the hero knows */
  if((m = t.match(/^aoSp:(\w+):(\d+)$/))){ if(c.g.flags.noMagic || !(c.spells||[]).length) return false; const k = m[1]; if(SPELLS[k] && T.spellTable(c)[k] && !knows(c, k)) return false; return num(c.at.WIZ) >= +m[2]; }
  if((m = t.match(/^aoWiz>=(\d+)$/))) return !c.g.flags.noMagic && (c.spells||[]).length > 0 && num(c.at.WIZ) >= +m[1];
  if(t==='aoJewel') return c.g.items.some(i => !i.weapon && /jewel|gem|diamond|ruby|emerald|pearl|opal|sapphire|topaz|stone/i.test(i.name));
  if(t==='aoWeapon') return !!(c.wpn && c.wpn.n!=='Bare hands');
  if(t==='aoMagicWpn') return !!(c.wpn && (c.wpn.magic || c.wpn.ench));
  if(t==='aoTreasure') return num(c.gold) > 0 || c.g.items.some(i => num(i.value) > 0);
  if(t==='akOddsSet') return !!c.g.akOdds;
  if(t==='akSingle') return Math.max(1, num(c.g.flags.nf)) <= 1;
  if(t==='missSure'){ const w = akMissileWpn(c); return !!(w && w.sure && !(w.minST && num(c.at.ST) < w.minST)); }
  if(t==='missWeak'){ const w = akMissileWpn(c); return !!(w && w.minST && num(c.at.ST) < Math.max(num(w.minST), num(w.pullST))); }
  if(t==='akCanPay') return num(c.gold) >= num(akRec(c).debt);
  if(t==='akForfeit') return !!akRec(c).forfeit;
  if((m = t.match(/^akDealt>(\d+)$/))){ const x = c.g.akf && c.g.akf.foes[0]; return !!x && num(x.mr0) - num(x.mr) > +m[1]; }
  if(t==='missEnch'){ const w = akMissileWpn(c); return !!(w && (w.magic || w.ench || /silver/i.test(w.n||''))); }
  if((m = t.match(/^akSpare>=(\d+)$/))) return num(c.gold) - num(c.g.flags.akBet) >= +m[1];
  if(t==='akEmpire') return akRec(c).slave==='empire';
  if((m = t.match(/^akDebt>(\d+)$/))) return num(akRec(c).debt) > +m[1];
  if((m = t.match(/^akcls:(\w+)$/))) return !!c.g.akf && c.g.akf.cls===m[1];
  if(t==='akbig') return !!c.g.akf && (c.g.akf.cls==='beast' || c.g.akf.cls==='monster');
  if(t==='akBadHurt') return num(c.at.CON) <= Math.min(num(c.max.CON) * (book(c).akBad || 0.5), 9);
  if(t==='virgin') return !!(c.flags && c.flags.virgin) || !!(c.g.flags.virgin);
  if(t==='akHurtYou') return num(c.at.CON) < num(c.max.CON);
  if(t==='akSlave') return !!akRec(c).slave;
  if(t==='onehand') return !!c.g.flags.onehand || perk(c,'onehand');
  switch(t){
    case 'lion': return !!c.g.lion;
    case 'female': return c.gender==='female';
    case 'male': return c.gender!=='female';
    case 'warrior': return isType(c,'warrior') && !isType(c,'wiz');
    case 'wizard': return isType(c,'wiz') || isType(c,'magic');
    case 'rogue': return isType(c,'rogue');
    case 'ww': return isType(c,'warrior') && isType(c,'wiz');
    case 'dagger': return isDagger(c.wpn) || c.g.items.some(i=>i.weapon && isDagger(i.weapon));
    case 'magicUser': return isType(c,'wiz') || isType(c,'magic') || isType(c,'rogue');
    case 'canCast': return castable(c).length > 0;
    case 'flame': return hasKit(c,'torch') || hasKit(c,'lantern');
    case 'light': return hasKit(c,'torch') || hasKit(c,'lantern') || perk(c,'pearl') || canCast(c,'WOW');
    case 'armor': return num(c.arm && c.arm.h) > 0;
    case 'bigWeapon': return wpnLarge(c);
    case 'wpnMagic': return !!(c.wpn && c.wpn.magic);
    case 'wpn3': return num(c.wpn && c.wpn.d) >= 3;
    case 'deluxe': return hasKit(c,'deluxe');
  }
  return false;
}
function srLine(c, x){
  const extra = x.dice.length>2 ? ' (doubles rolled again)' : '';
  return `L${x.L} saving roll on ${x.attr}${x.swap?' ('+x.swap+')':''}: ${x.s}${extra} ${sg(x.val)} = ${x.tot}, needed ${x.need}. ${x.ok?'Made it':'Missed'}${x.how?' ('+x.how+')':''}.${x.ap?` +${x.ap} AP.`:''}`;
}
function srWith(c, st){ const lvl = st.lvl||1; let attr = st.attr||'LK'; let bump = 0;
  if(st.blg){ attr = 'LK'; c.g.flags.blg = false; say(c, 'Better Lucky Than Good: you use your Luck.'); }
  if(st.tal && hasItem(c, st.tal)){ bump = 3; say(c, 'Your talent adds 3.'); }
  if(bump) c.at[attr] = num(c.at[attr]) + bump;
  let x = srDo(c, lvl, attr);
  if(bump) c.at[attr] = num(c.at[attr]) - bump;
  if(!x.ok && st.voice && st.marm){ const it = c.g.items.find(i=>i.k==='marmalade'); if(it){ c.g.items = c.g.items.filter(i=>i!==it); const t2 = x.s*2 + x.val; say(c, `The marmalade doubles your roll: ${t2}.`); if(t2 >= x.need && !x.fumble) x = Object.assign({}, x, {ok:true}); } }
  return x; }
function lvOf(c, v){ if(typeof v!=='string') return v; let m = v.match(/^f(\d+)$/); if(m) return +m[1] * Math.max(1, num(c.g && c.g.flags.nf)); if(v==='turn') return Math.max(1, num(c.g && c.g.fight && c.g.fight.turn)) * Math.max(1, num(c.g && c.g.flags.nf)); return v; }
function normLv(c, st){ if(st && typeof st.lvl==='string' && /^f\d+$/.test(st.lvl)) st.lvl = lvOf(c, st.lvl); }
function srDo(c, lvl, attr){
  lvl = lvOf(c, lvl);
  if(c.g && c.g.flags && c.g.flags.srShift && typeof lvl==='number') lvl = Math.max(1, lvl + num(c.g.flags.srShift));
  /* 'Climbing/Dodging~ST': roll on the hero's talent if they have one of those, otherwise on the attribute */
  if(attr && attr.includes('~')){ const [ts, fb] = attr.split('~'), have = ts.split('/').filter(k => c.tal && num(c.tal[k]) > 0);
    if(have.length){ const k = have.reduce((a,b) => num(c.tal[b]) > num(c.tal[a]) ? b : a); c.at[k] = num(c.tal[k]); try { return srDo(c, lvl, k); } finally { delete c.at[k]; } }
    attr = fb; }
  if(attr && /^[A-Z]+\+[A-Z]+\/2$/.test(attr) && !c.__av){ const [a1, a2] = attr.replace('/2','').split('+'); c.__av = 1; c.at.AVG = Math.floor((num(c.at[a1]) + num(c.at[a2]))/2); try { const x = srDo(c, lvl, 'AVG'); x.attr = `the average of ${a1} and ${a2}`; return x; } finally { delete c.at.AVG; delete c.__av; } }
  if(attr==='MDEX' && !c.__md){ c.__md = 1; c.at.MDEX = Math.max(1, num(c.at.DEX) - num(c.g.flags.akDexPen)); try { return srDo(c, lvl, 'MDEX'); } finally { delete c.at.MDEX; delete c.__md; } }
  if(attr && attr.includes('|')){ const ks = attr.split('|').filter(k => c.at[k]!=null && c.at[k]!==''); attr = ks.reduce((a,k) => num(c.at[k]) > num(c.at[a]) ? k : a, ks[0] || 'LK'); }
  if(c.g && c.g.flags.arrows && !c.g.flags.immune){ c.at.CON = num(c.at.CON) - 1; say(c, 'The arrow poison costs you 1 CON.'); }
  const x = T.sr(c, lvl, attr, d6);
  if(c.min7 && x.ok && x.dice && x.dice.length >= 2 && x.dice[0] + x.dice[1] < 7){ x.ok = false; x.how = 'your constant pain: a roll under 7 always misses'; }
  if(c.g && c.g.flags){ const F = c.g.flags;
    if(!x.ok && !x.fumble && num(F.srReroll) > 0){ F.srReroll = num(F.srReroll) - 1; const y = T.sr(c, lvl, attr, d6); y.how = `missed with ${x.tot}; you use your reroll`; if(y.ok) Object.assign(x, y, {ap: x.ap + y.ap}); else x.how = `missed, and missed the reroll too (${y.tot})`; }
    if(x.ok && F.srCurse && num(x.tot) - num(x.need) <= 2){ const y = T.sr(c, lvl, attr, d6); const ap = x.ap + y.ap; if(!y.ok || y.tot < x.tot){ Object.assign(x, y); } x.ap = ap; x.how = `the dark portent: made by 2 or less, so you roll again and take the worse (${y.tot})`; } }
  if(x.attr==='LK' && num(c.autoLK) > 0){ c.autoLK = num(c.autoLK) - 1; if(!x.ok){ x.ok = true; x.how = `Dyse's blessing makes it for you (${c.autoLK} left)`; } }
  if(c.g){ c.g.srLog = c.g.srLog || []; c.g.srLog.push(x.s); c.g.flags._lastMiss = x.ok ? 0 : Math.max(1, num(x.need) - num(x.tot)); c.g.flags._lastBy = num(x.tot) - num(x.need); }
  c.ap = num(c.ap) + x.ap; rec(`L${lvl} saving roll on ${x.attr}`, x.dice, 6, x.val, x.ok ? 'Made it' : 'Missed');
  say(c, srLine(c, x)); return x;
}
function margin(c, lvl, attr){
  const x = srDo(c, lvl, attr), miss = x.ok ? 0 : Math.max(1, x.need - x.tot);
  return {ok:x.ok, miss, fumble: !!x.fumble || (!x.ok && x.dice && x.dice.length===2 && x.dice[0]+x.dice[1]===3)};
}
function foeHitsOnly(c, mr, label){
  const dice = T.monDice(c, mr, mr), adds = T.monAdds(c, mr, 1), r = roll(dice), t = sum(r)+adds, h = hurt(c, t);
  rec(`${label} attacks`, r, 6, adds); say(c, `${label} rolls ${t}: you take ${h} after armor. CON ${c.at.CON}.`); return h;
}

/* ---------- saving rolls and checks ---------- */
function coinsResolve(c, cap, then, a, b){ const took = num(c.g.flags.coins);
  say(c, `${a?`Chart (${a}, ${b}): `:'Chart: '}${cap}. You picked up ${took}.`);
    if(took > cap){ const diff = took - cap, keys = ['ST','IQ','LK','CON','DEX','CHR','WIZ','SPD'].filter(k => c.at[k]!=null), tot = keys.reduce((s,k)=>s+num(c.at[k]),0), left = tot - diff;
      say(c, `A poisoned coin! ${diff} points come off your attributes.`);
      if(left < keys.length){ return finish(c,'dead'); }
      const each = Math.floor(left/keys.length), rem = left - each*keys.length; keys.forEach(k => c.at[k] = each); c.max.CON = each;
      say(c, `Your attributes are spread evenly: ${each} each.${rem?` ${rem} left over to place where you like.`:''}`);
      if(rem) c.g.remPick = {t:'choose', q:`Place the ${rem} left-over point${rem>1?'s':''}`, o: keys.map(k => [k, [{t:'stat', a:k, op:'add', v:rem, perm:true, max:k==='CON'}]])}; }
    addMoney(c, took, 'gp'); markK(c, 'find'); mark(c, `${took} gp`); say(c, `You keep ${took} gp.`); if(c.g.remPick){ const p = c.g.remPick; c.g.remPick = null; c.g.q.unshift(p, {t:'goto', to:then}); return run(c); } enter(c, then); }
function gauntReady(f, v){ const at = f[v+'At']; return at==null || num(f.turn) - at >= (v==='punch' ? 5 : 10); }
function jabKill(c, k){ if(k==='wpn') c.wpn = {n:'Bare hands', d:1, a:0}; else if(k==='arm') c.arm = {n:'None', h:0}; else if(k==='sh') c.sh = {n:'None', h:0}; else if(k.startsWith('item:')){ const id = k.slice(5), it = c.g.items.find(i => i.id===id); if(it){ if(it.worn) try { A.guse(c, id); } catch(e){} c.g.items = c.g.items.filter(i => i!==it); } } }
function attrLabel(c, a){ a = String(a||'LK'); const nm = k => ({ST:'Strength',IQ:'Intelligence',LK:'Luck',CON:'Constitution',DEX:'Dexterity',CHR:'Charisma',WIZ:'Wizardry',SPD:'Speed'})[k] || k;
  if(a.includes('~')){ const [ts, fb] = a.split('~'), have = ts.split('/').filter(k => c.tal && num(c.tal[k]) > 0); return have.length ? `your ${have[0]} talent` : nm(fb); } return nm(a); }
function savingRoll(c, lvl, attr){ return srDo(c, lvl, attr).ok; }

/* ---------- fights ---------- */
function isDagger(w){ return !!w && (w.k==='dagger' || /dagger|knife|sax|dirk|stiletto|kris|main.gauche|natural/i.test(w.n||'')); }
function restoreWpn(c){ if(c.g && c.g.saveWpn){ c.wpn = c.g.saveWpn; c.g.saveWpn = null; } }
function makeFoe(c, mr){ const R = book(c).rules || {}; if(R.mrPerAdds && !(c.g && c.g.flags && c.g.flags[R.mrPerAdds.skipFlag])){ const extra = Math.floor(Math.max(0, num(ttAdds(c)) - R.mrPerAdds.over) / 10) * 10; if(extra > 0) mr = num(mr) + extra; } return {mr, mr0: mr}; }
function boost(c, mr){ let m = mr + (c.g.plus10 ? 10 : 0); if(hasItem(c,'ruby')) m *= 2; return m; }
function startFight(c, f){
  if(hasItem(c,'necklace') && d6()+d6()===12){
    say(c, `Your emerald necklace charms the ${f.name}: it hands over its treasure and lets you pass.`);
    if(f.tr && d6() <= f.tr) treasure(c);
    c.g.q.shift(); c.g.q.unshift(...(f.win||[])); return run(c);
  }
  if(c.wpn && c.wpn.fightsLeft!=null){ if(num(c.wpn.fightsLeft) <= 0){ say(c, `Your ${c.wpn.n} has decomposed and is useless.`); const sp = c.g.items.find(i => i.weapon); c.wpn = sp ? Object.assign({}, sp.weapon) : {n:'Bare hands', d:1, a:0}; if(sp) c.g.items = c.g.items.filter(i => i!==sp); } else { c.wpn.fightsLeft = num(c.wpn.fightsLeft) - 1; say(c, `Your ${c.wpn.n}: ${c.wpn.fightsLeft} more fight${c.wpn.fightsLeft===1?'':'s'} before it decomposes.`); } }
  c.g.mods.armHalf = false;
  if(num(c.g.flags.rmPoison) > 0){ f.poisonAdds = num(c.g.flags.rmPoison); c.g.flags.rmPoison = 0; say(c, `Your poisoned blade: +${f.poisonAdds} to your weapon for this fight.`); }
  f.turn = 0; f.log = []; for(const x of (f.foes||[])) if(x.mr0==null) x.mr0 = x.mr; c.g.fight = f; mark(c, f.name);
  if(c.g.flags.berserkNext){ c.g.flags.berserkNext = false; f.berserk = true; f.noRun = true; say(c, 'The gods\' curse: you go berserk in this fight.'); }
  if(perk(c,'ape')){ const r = [d6(), d6()], t = r[0]+r[1]; rec('Ape brain', r, 6, 0); if([2,3,11,12].includes(t)){ f.berserk = true; f.noRun = true; say(c, `Ape brain (${t}): you go berserk and cannot stop until subdued.`); } }
  if(f.forceWpn){ c.g.saveWpn = c.wpn; c.wpn = Object.assign({}, f.forceWpn); say(c, `You fight with ${c.wpn.n} (${c.wpn.d} dice).`); }
  else if(f.daggerOnly && !isDagger(c.wpn)){ const d = c.g.items.find(i => i.weapon && isDagger(i.weapon)); c.g.saveWpn = c.wpn; c.wpn = d ? Object.assign({}, d.weapon) : (f.forceIfNone ? Object.assign({}, f.forceIfNone) : {n:'Natural weapons', d:1, a:0}); say(c, `Only a dagger or your natural weapons will do here: you fight with ${c.wpn.n}.`); }
  const w = c.wpn || {};
  if(w.iqDrain){ c.at.IQ = num(c.at.IQ) - w.iqDrain; say(c, `${w.n} takes ${w.iqDrain} IQ as you draw it. IQ ${c.at.IQ}.`); }
  if(w.wizDrain && c.at.WIZ!=null && (isType(c,'wiz') || isType(c,'magic'))){ c.at.WIZ = num(c.at.WIZ) - w.wizDrain; say(c, `A wizard using ${w.n}: it drains ${w.wizDrain} WIZ. WIZ ${c.at.WIZ}.`); }
}
function startWM(c, st){
  const r = st.r || (d6()+d6()), m = book(c).WM[r];
  if(!st.r) rec('Wandering monster table', [], 6, r);
  if(st.friendly && st.friendly.r.includes(r) && test(c, st.friendly.test)){ say(c, `Wandering monster (${r}): ${m.name}. ${st.friendly.say||'You need not fight them.'}`); c.g.q.shift(); return run(c); }
  if(m.steps){ say(c, `Wandering monster (${r}): ${m.name}.`); c.g.q.shift(); if(st.waterOnly && !m.water){ say(c, 'It does not live in the water, so it leaves you alone.'); return run(c); } if(st.ifR && st.ifR[r]){ c.g.q.unshift(...st.ifR[r]); return run(c); } c.g.q.unshift(...m.steps); return run(c); }
  let n = 1, foes = [];
  if(m.count && st.n==null){ if(!st.pend){ st.pend = 'count'; say(c, `Wandering monster (${r}): ${m.name}. Roll to see how many.`); } return; }
  if(m.count) n = st.n;
  if(!m.count) say(c, `Wandering monster (${r}): ${m.name}.`);
  if(m.direct && m.immune && c.g.flags[m.immune]){ say(c, `You are immune to the ${m.name.toLowerCase()} now; they leave you alone.`); c.g.q.shift(); return run(c); }
  if((m.direct || m.auto) && st.dmg==null){ if(!st.pend){ st.pend = 'dmg'; if(m.count) say(c, `${m.name}.`); } return; }
  if(m.direct && m.immune && c.g.flags[m.immune]){ say(c, `You are immune to the ${m.name.toLowerCase()} now; they leave you alone.`); c.g.q.shift(); return run(c); }
  if(m.direct){ const h = Math.max(0, st.dmg); if(h<=0){ say(c, `The ${m.name.toLowerCase()} do not attack you.`); } else { c.at.CON = num(c.at.CON) - h; say(c, `${m.note||'You cannot fight them.'} You take ${h} hits. CON ${c.at.CON}.`); if(m.immune) c.g.flags[m.immune] = true; } if(checkDeath(c)) return; c.g.q.shift(); return run(c); }
  if(m.auto){ const x = {t: st.dmg}; c.at.CON = num(c.at.CON) - x.t; say(c, `${m.note||''} You take ${x.t} hits. CON ${c.at.CON}.`.trim()); if(checkDeath(c)) return; c.ap = num(c.ap) + num(m.mr); say(c, `You kill it. +${num(m.mr)} AP.`); c.g.q.shift(); if(m.special==='jelly'){ say(c,'You spend a turn cleaning the slime off your weapon.'); c.g.q.unshift({t:'wm', slip:true}); } if(!st.noTreasure && m.tr) c.g.q.unshift({t:'trChance', tr:m.tr}); return run(c); }
  if(n<=0){ say(c, 'The bees fly off without bothering you.'); c.g.q.shift(); return run(c); }
  if(m.kind==='bat' && c.g.mods.batbane){ say(c, 'Your bat-bane sword destroys the bats instantly.'); c.ap = num(c.ap) + 10*n; c.g.q.shift(); return run(c); }
  /* the +10 advice is applied once per encounter, so a swarm of ten-point bees or rats isn't multiplied */
  if(m.pre && m.pre.includes('shogSR') && st.shog==null){ if(!st.pend){ st.pend = 'shog'; say(c, 'You hear piccolo music first.'); } return; }
  if(st.shog!=null) c.g.flags.shogSR = st.shog;
  for(let i=0;i<n;i++) foes.push(m.con ? {mr:m.con, mr0:m.con, fd:m.dice, fa:m.adds, ar:m.ar||0} : Object.assign(makeFoe(c, i===0 ? boost(c, m.mr) : (hasItem(c,'ruby') ? m.mr*2 : m.mr)), {ar:m.ar||0}));
  c.g.q[0] = {t:'fight', live:true};
  startFight(c, {name:m.name, foes, water:!!m.water, noPoison:!!m.noPoison, special:m.special||'', regen:m.regen, apOverride:m.ap, trMagic:!!m.magic, dodge:m.dodge, rabies:m.rabies, knock:m.knock, tr: st.noTreasure?0:m.tr, loot:m.wpn, wm:true, noRun:!!st.noRun || !book(c).rules.runTo, half: !!(st.half || c.g.halfNext), halfFirst: !!(st.halfFirst || c.g.halfFirstNext), win:[]});
  c.g.halfNext = false; c.g.halfFirstNext = false;
}
function startBookFight(c, st){
  const foes = [];
  if(st.ak && c.g.akf){ for(const x of c.g.akf.foes) if(num(x.mr) > akDownAt(c, x)) foes.push(Object.assign({}, x)); }
  else if(st.foes){ for(const x of st.foes){ const nn = x.nFlag ? Math.max(1, num(c.g.flags[x.nFlag])) : (x.n||1); for(let i=0;i<nn;i++) foes.push(x.mr!=null ? Object.assign(makeFoe(c, x.mr), {ar:x.ar||0, w:x.w, drop:x.drop}) : {mr:x.con, mr0:x.con, fd:x.diceFlag ? num(c.g.flags[x.diceFlag]) : x.dice, fa:x.adds + (x.addsFlag ? num(c.g.flags[x.addsFlag]) : 0), ar:x.ar||0, w:x.w, drop:x.drop, at:x.at}); } }
  else if(st.copyYou){ const w = c.wpn || {n:'Bare hands', d:1}; for(let i=0;i<st.copyYou;i++) foes.push({mr:num(c.at.CON), mr0:num(c.at.CON), fd:Math.max(1, num(w.d)) + (w.n!=='Bare hands' ? T.warDice(c) : 0), fa:ttAdds(c) + num(w.a), ar:armor(c)}); say(c, `Two copies of you: CON ${c.at.CON}, ${Math.max(1,num(w.d))} dice + ${ttAdds(c)+num(w.a)}, armor ${armor(c)}${w.magic?' (they carry plain copies of your enchanted weapon)':''}.`); }
  else if(st.fixedMR || st.fixedFlag){ const MR = st.fixedFlag ? num(c.g.flags[st.fixedFlag]) * (st.fixedMul||1) : st.fixedMR; const n0 = st.n || 1; for(let i=0;i<n0;i++) foes.push({mr: st.con, mr0: st.con, fd: T.monDice(c, MR, MR), fa: T.monAdds(c, MR, 1), ar: st.ar||0, ess: Math.floor(MR/2)}); st.ap = st.ap != null ? st.ap : MR * n0; }
  else if(st.con || st.conFlag){ const t2 = c.g.flags.tav2 && st.special==='tav', k = t2 && !st.tav2 ? 2 : 1, con = (st.conFlag ? num(c.g.flags[st.conFlag]) : st.con) + (t2 && st.tav2 ? st.tav2.con : 0); const nn = st.nFlag ? (num(c.g.flags[st.nFlag]) || st.n || 1) : (st.n || 1); for(let i=0;i<nn;i++) foes.push({mr: con*k, mr0: con, fd: st.dice*k, fa: (st.addsFlag ? num(c.g.flags[st.addsFlag])*(st.addsMul||1) : 0) + st.adds*k + (t2 && st.tav2 ? st.tav2.adds : 0), ar: st.ar||0}); }
  else {
    const fresh = !st.flag || (c.g.flags[st.flag]==null && st.mr!=null);
    let mr = st.flag ? (fresh ? st.mr : num(c.g.flags[st.flag])) : st.mrFlag ? num(c.g.flags[st.mrFlag]) * (st.mrMul||1) : st.mr;
    if(fresh && typeof mr==='number' && c.g.flags.mrAdj){ const a = num(c.g.flags.mrAdj); mr = Math.max(1, mr + a); say(c, `The fortune stones: its rating is ${a>0?'+':''}${a}, so ${mr}.`); }
    if(st.nFlag) st.n = num(c.g.flags[st.nFlag]) || st.n;
    if(mr==='fighter') mr = (20 + (c.g.plus10?10:0)) * num(c.g.flags.fighterMult||1);
    else if(fresh) mr = boost(c, mr);
    const n = st.n || 1; for(let i=0;i<n;i++) foes.push(Object.assign(makeFoe(c, mr), {ar: st.ar||0}, st.fdFix ? {fdFix: st.fdFix} : {}));
  }
  c.g.q[0] = {t:'fight', live:true};
  if(st.grow){ const extra = api.shared(st.grow).reduce((a,b)=>a+num(b),0); if(extra){ foes.forEach(x=>{ x.mr += extra; x.mr0 += extra; }); say(c, `It has grown by ${extra} from the heroes it has eaten.`); } }
  startFight(c, {regen:st.regen, magicEnd:st.magicEnd, koSay:st.koSay, poisonTick:st.poisonTick, poisonFlag:st.poisonFlag, poisonAdd:st.poisonAdd, name:st.name || (c.g.akf && st.ak ? (c.g.akf.n>1 ? c.g.akf.plural : c.g.akf.name) : st.name), foes, ak:!!st.ak, akMode:st.akMode, pierce:!!st.pierce, after:st.after, rounds:st.rounds, firstMinus:st.firstMinus, spellWin:st.spellWin, forceIfNone:st.forceIfNone, archers:!!st.archers, ambushFlag:st.ambushFlag, freeCasts:st.freeCasts, foeFree1:!!st.foeFree1, foeBerserk:!!st.foeBerserk, half:!!st.half, foeDouble:!!st.foeDouble, foeFixed:st.foeFixed, foeTot2:st.foeTot2, youSR:st.youSR, foeSR:st.foeSR, koAt:st.koAt, lose:st.lose, sonicFoe:!!st.sonicFoe, fnote:st.note, noFlee:!!st.noFlee, asNet:!!st.asNet, poisonHalf:!!st.poisonHalf, noPoison:!!st.noPoison, edged:!!st.edged, magicFoe:!!st.magicFoe, grow:st.grow, fullStr:st.fullStr, dblFirst:st.dblFirst, lessDie:st.lessDie, fleeWin:st.fleeWin, regenYou: hasItem(c,'regen'), preSR:st.preSR, noHarm:st.noHarm, autoHit:st.autoHit, maxRounds: st.maxRoundsFlag ? Math.max(0, num(c.g.flags[st.maxRoundsFlag])) || 0.5 : st.maxRounds, overRounds:st.overRounds, rounds:st.rounds, after:st.after, forceWpn:st.forceWpn, tookFlag:st.tookFlag, water:!!st.water, whirl:st.whirl, oneAt:st.oneAt, dodgeTal:st.dodgeTal, lowDeath:st.lowDeath, lowTo:st.lowTo, venomDEX:st.venomDEX, freeCasts:st.freeCasts, silent:!!st.silent, addsHalf:!!st.addsHalf, ko2:!!st.ko2, lose:st.lose, noDisease:!!st.noDisease, invisOdd:!!st.invisOdd, reinforce:st.reinforce, bareFirst:!!st.bareFirst, addsOnly:st.addsOnly, web:st.web, venomYou:!!st.venomYou, escape:st.escape, thrw:st.thrw, hitsKill:!!st.hitsKill, foeKO:st.foeKO, armorOnce:!!st.armorOnce, foeAr:st.foeAr, killFlag:st.killFlag, breakFree:st.breakFree, breakAt:st.breakAt, berserk:!!st.berserk, daggerOnly:!!st.daggerOnly, onDeath:st.onDeath, dark: st.dark && !c.g.flags.light, fleeAt: st.fleeAt, spiteEnd: st.spiteEnd, ao: st.ao, fnote: st.note, special:st.special||'', tr:st.tr||0, trMagic:!!st.trMagic, after2:st.after2, regen:st.regen, wm:false, win:st.win, ap:st.ap, flag:st.flag, noRun: st.noRun || !book(c).rules.runTo, magic: !!st.magic && !c.g.flags.noMagic, free1: !!st.free1, mult: st.mult||1, flag: st.flag || st.conFlag});
}
const waitWave = (f, x) => !!x.w && f.foes.some(y => y.mr > 0 && num(y.w) < x.w);
const alive = f => f.foes.filter(x => x.mr > 0 && !(x.at && f.turn < x.at) && !waitWave(f, x));
function foeRoll(c, f){
  let dice = 0, adds = 0;
  for(const x of (f.oneNow ? alive(f).slice(0,1) : f.skipNow ? alive(f).slice(Math.min(f.skipNow, alive(f).length-1)) : alive(f))){ if(x.fd!=null){ dice += (x.drop && x.mr <= x.drop.at) ? x.drop.dice : x.fd; adds += x.fa; } else { dice += x.fdFix || T.monDice(c, x.mr, x.mr0); adds += T.monAdds(c, f.fullStr ? x.mr0 : x.mr, f.turn); } }
  if(f.bonusDie){ dice += f.bonusDie; f.bonusDie = 0; }
  if(f.dblFirst && f.turn===1) adds *= 2;
  dice = Math.max(dice ? 1 : 0, dice + num(c.g.mods.foeDice));
  if(f.foeFixed) return {r:[], t:f.foeFixed, adds:f.foeFixed, six:0};
  if(num(f.stun) > 0){ f.stun--; return {r:[], t:0, adds:0, six:0, stunned:true}; }
  let r = roll(dice); if(f.foeBerserk){ let cur = r.slice(), g = 0; for(;;){ const cnt = {}; cur.forEach(v=>cnt[v]=(cnt[v]||0)+1); const k = Object.values(cnt).filter(n=>n>1).reduce((a,n)=>a+n,0); if(!k || g++>20) break; const x = roll(k); r = r.concat(x); cur = x; } }
  let t = sum(r)+adds; if(c.g.flags.invis) t = Math.floor(t/2); if(f.foeTot2) t *= 2; if(f.ao && f.ao.foeMul) t = Math.floor(t * f.ao.foeMul); return {r, t, adds, six: r.filter(v=>v===6).length};
}
function youRoll(c, f){
  let d = (num(c.wpn.d)===0 && num(c.wpn.a)>0 ? 0 : Math.max(1, num(c.wpn.d))) * (c.g.mods.diceMul||1) + (c.wpn.n!=='Bare hands' ? T.warDice(c) : 0);
  if(hasItem(c,'snow')) d += 1;
  if(c.wpn && c.wpn.later && f && f.turn > 1) d += num(c.wpn.later.d) - Math.max(1, num(c.wpn.d));
  d = Math.round(d * akWMul(c));
  d += num(c.bodyDice);
  if(f && f.punch){ d = Math.min(10, Math.floor(num(c.at.ST)/2)); }
  if(f.lessDie) d = Math.max(1, d - 1);
  if(c.g.mods.flying) d += Math.max(1, num(c.wpn.d));
  if(c.g.slip && f && f.turn > 1) d = 1;
  if(c.g.dis && c.g.dis.staph && num(c.at.CON) <= num(c.max.CON)/2 && d > 2){ d = 2; }
  let pAdds = ttAdds(c);
  if(f && f.armNow && f.armNow.turn===f.turn){ const s0 = c.at.ST; c.at.ST = num(s0) * f.armNow.k; pAdds = ttAdds(c); c.at.ST = s0; }
  if(f && f.addsOnly){ const v = num(c.at[f.addsOnly]); pAdds = v > 12 ? v - 12 : (T.R(c).low && v < 9 ? v - 9 : 0); }
  let adds = pAdds + (c.wpn.later && f && f.turn > 1 ? num(c.wpn.later.a) : num(c.wpn.a)) + num(c.extra) + num(c.g.mods.adds);
  if(f && f.bareFirst && f.turn===1){ d = 1; adds = pAdds; }
  if(f && f.addsHalf){ const aa = k => { const v = num(c.at[k]); return v > 12 ? v - 12 : (T.R(c).low && v < 9 ? v - 9 : 0); }; adds = adds - pAdds + Math.floor((aa('DEX') + aa('LK'))/2); }
  if(f && f.bloodCur){ const s0 = c.at.ST, a0 = ttAdds(c); c.at.ST = num(s0) + f.bloodCur; adds += ttAdds(c) - a0; c.at.ST = s0; }
  if(c.g.potion) adds += Math.max(0, num(c.at.ST)*3 - 12) - Math.max(0, num(c.at.ST)-12);
  if(c.g.mods.once){ adds += c.g.mods.once; delete c.g.mods.once; }
  if(f.halveAdds) adds = Math.floor(adds/2);
  if(f && (f.extraD || (f.extraD1 && f.turn===f.extraD1))) d += 1;
  if(c.wpn && c.wpn.addsMul) adds = adds * c.wpn.addsMul;
  if(f && f.poisonAdds) adds += f.poisonAdds;
  if(c.wpn && c.wpn.stAdds2){ adds += Math.max(0, num(c.at.ST) - 12); }
  let r = roll(d);
  if(c.wpn && c.wpn.ones){ let k = r.filter(v=>v===1).length, guard = 0; while(k > 0 && guard++ < 50){ const x = roll(k); r = r.concat(x); k = x.filter(v=>v===1).length; } }
  if(f && f.berserk){ let cur = r.slice(), guard = 0; for(;;){ const cnt = {}; cur.forEach(v=>cnt[v]=(cnt[v]||0)+1); const k = Object.values(cnt).filter(n=>n>1).reduce((a,n)=>a+n,0); if(!k || guard++>20) break; const x = roll(k); r = r.concat(x); cur = x; } }
  if(c.wpn && c.wpn.explode){ let k = r.filter(v=>v===6).length, guard = 0; while(k > 0 && guard++ < 50){ const x = roll(k); r = r.concat(x); k = x.filter(v=>v===6).length; } }
  let t = sum(r) + adds;
  if(c.wpn && c.wpn.square) t = sum(r) * sum(r) + adds;
  if(f && f.capNow && f.capNow===f.turn) t *= 2;
  if(c.wpn && c.wpn.twoTurns && f && f.turn){ const r2 = roll(d); r = r.concat(r2); t += sum(r2) + adds; adds *= 2; }
  if(c.wpn && c.wpn.tin && f && f.turn){ const mul = c.wpn.tin[num(c.wpn.used)] || 0; t = sum(r)*mul + adds; c.wpn.used = num(c.wpn.used) + 1; if(num(c.wpn.used) >= c.wpn.tin.length){ c.g.tinGone = true; } }
  if(f.twice){ const r2 = roll(d), t2 = sum(r2) + adds; if(t2 > t){ r = r2; t = t2; } f.twice = false; }
  if(c.wpn && c.wpn.minST===true) t = Math.max(t, num(c.at.ST));
  if(f.half || (f.halfFirst && f.turn===1)) t = Math.floor(t/2);
  if(f.halfNow){ t = Math.floor(t/2); f.halfNow = false; }
  if(f.asNet){ const r2 = roll(5); r = r2; t = sum(r2) + 63; }
  return {r, t, adds, six: r.filter(v=>v===6).length};
}
function damageFoes(f, n){
  for(const x of f.foes){ if(n<=0) break; if(x.mr<=0 || (x.at && f.turn < x.at) || waitWave(f, x)) continue; if(x.ar){ n -= x.ar; if(n<=0) break; } const k = Math.min(x.mr, n); x.mr -= k; n -= k; }
}
function dodgeTalOf(c, f){ if(!f.dodgeTal || !c.tal) return ''; const L = f.dodgeTal.split('/').filter(k => num(c.tal[k]) > 0); return L.length ? L.reduce((a,b) => num(c.tal[b]) > num(c.tal[a]) ? b : a) : ''; }
function fightPre(c, f){ if(f.venomPending) return 'venom'; if(f.akMode==='croc' && f.crocDue===f.turn && f.crocDone!==f.turn) return 'crocST'; if(akPreNeed(c, f)) return 'akSR'; if(f.oneAt && !f.archers && alive(f).length > 1 && f.oneTurn!==f.turn+1) return 'oneAt'; if(dodgeTalOf(c, f) && alive(f).length > 1 && f.dtTurn!==f.turn+1) return 'dodgeTal'; if(f.water && f.drownTurn!==f.turn+1) return 'drownSR'; if(f.silent && f.silentTurn!==f.turn+1) return 'silentSR'; if(f.web && f.webTurn!==f.turn+1) return 'webSR'; if(f.web && f.webEntTurn!==f.turn+1 && num(c.at.DEX) < 0) return 'webEnt'; if(f.special==='blind' && !f.blindSR) return 'blind'; if(f.special==='dodgeSR' && f.dsrTurn!==f.turn+1) return 'dodgeSR'; if(f.special==='spider' && f.turn===0 && !f.webDone) return 'web'; if(c.g.slip && f.turn>=2 && f.slipTried!==f.turn) return 'slip'; if(f.preSR && !c.g.flags.deadly && f.preTurn!==f.turn+1) return 'preSR'; if(f.foeSR && f.foeTurn!==f.turn+1) return 'foeSR'; if(f.youSR && f.youTurn!==f.turn+1) return 'youSR'; return ''; }
function round(c, mode){
  const f = c.g.fight; if(!f) return;
  f.turn++; f.usedWeapon = true; if(f.ak){ c.g.flags.turns = num(c.g.flags.turns) + 1; if(!f.start) f.start = num(c.at.CON);
    if(f.magicEnd && c.wpn && !(c.wpn.magic || c.wpn.ench)){ const tempNow = akWMul(c) > 1 || c.g.mods.zap;
      if(f.tempOn && !tempNow && f.foes.some(x => x.mr > 0)){ f.tempOn = false;
        if(f.magicEnd==='break'){ say(c, `The magic wears off your ${c.wpn.n} and it breaks.`); const it = c.g.items.find(i => i.weapon && (i.weapon.magic || i.weapon.ench)); c.wpn = it ? Object.assign({}, it.weapon) : {n:'Bare hands', d:1, a:0}; if(it){ c.g.items = c.g.items.filter(i => i!==it); say(c, `You draw your ${c.wpn.n}.`); } }
        else { say(c, 'The magic wears off your weapon.'); akSync(c, f); c.g.fight = null; c.g.q.shift(); c.g.q.unshift({t:'goto', to:f.magicEnd}); return run(c); } }
      f.tempOn = tempNow; }
    if(akImmune(c)) f.snap = f.foes.map(x => x.mr); }
  if(f.ao && f.ao.drown){ if(savingRoll(c, 2, 'LK')){ f.dl = 2; say(c, 'You get a lungful of air.'); } else { f.dl = num(f.dl || 2) + 1; const mm = margin(c, f.dl, 'CON'); if(!mm.ok){ c.at.CON = num(c.at.CON) - mm.miss; say(c, `You are drowning: ${mm.miss} off your CON. CON ${c.at.CON}.`); if(checkDeath(c)) return; } } }
  if(f.ao){ if(f.ao.turnsFlag) c.g.flags[f.ao.turnsFlag] = f.turn; if(f.ao.halveAfter1) f.halveAdds = f.turn > 1;
    if(f.aoDrawAt && f.turn > f.aoDrawAt){ f.aoDrawAt = 0; const sp = c.g.items.find(i => i.weapon); if(sp){ c.wpn = Object.assign({}, sp.weapon); c.g.items = c.g.items.filter(i => i!==sp); say(c, `You draw your ${c.wpn.n}.`); } else say(c, 'You have no other weapon: you fight on barehanded.'); }
    f.aoNoDmg = false; if(f.ao.hitSR){ if(!savingRoll(c, f.ao.hitSR.lvl||1, f.ao.hitSR.attr||'SPD')){ f.aoNoDmg = true; say(c, f.ao.hitSR.say || 'You miss the saving roll: this round your roll only defends.'); } } }
  if(f.venomOn && !f.noPoison){ damageFoes(f, num(c.g.mods.venom)); }
  if(f.special==='giant' && mode==='dodge'){
    if(savingRoll(c,1,f.dodge||'LK')){ const r = roll(Math.max(1,num(c.wpn.d))*(c.g.mods.diceMul||1)); damageFoes(f, sum(r)); rec('Dodge and strike', r, 6, 0); say(c, `You dodge and strike for ${sum(r)}. Giant MR ${alive(f).length?f.foes[0].mr:0}.`); }
    else { say(c,'The giant smashes you flat.'); return finish(c,'dead'); }
    return afterRound(c, f, 0);
  }
  if(book(c).rules.disease && (c.g.dis || num(c.g.leeches))){ f.lostTurn = disTick(c, true); if(checkDeath(c)) return; } else f.lostTurn = false;
  if(f.water && f.drownTurn!==f.turn){ drownSR(c, f, f.whirl); if(checkDeath(c)) return; }
  if(f.reinforce && f.turn === num(f.reinforce.after) + 1 && !f.reinforced){ f.reinforced = true; for(let i=0;i<f.reinforce.n;i++) f.foes.push(makeFoe(c, f.reinforce.mr)); say(c, `${f.reinforce.n} more join the fight.`); }
  if(f.archers){ const n = alive(f).length; if(n){ c.at.CON = num(c.at.CON) - n; say(c, `${n} archer${n>1?'s':''} still shooting: ${n} off your CON. CON ${c.at.CON}.`); if(checkDeath(c)) return; } if(f.turn % 5 === 0){ const d = f.foes.find(x => x.mr<=0); if(d){ d.mr = d.mr0; say(c, 'A fresh archer steps in to replace a dead one.'); } } }
  f.oneNow = !!f.archers || (f.oneTurn===f.turn && !!f.oneOk); f.skipNow = f.dtTurn===f.turn ? num(f.dtSkip) : 0;
  if(f.web && f.webEntTurn===f.turn && f.webEntLost){ f.lostTurn = true; }
  if(num(f.koLeft) > 0){ f.lostTurn = true; f.koLeft--; say(c, 'You are out cold from the pain.'); }
  const before = alive(f).reduce((a,x)=>a+x.mr,0);
  f.bloodCur = num(f.bloodNext); f.bloodNext = 0;
  if(c.g.tinGone){ c.g.tinGone = false; say(c, `Your ${c.wpn.n} is used up and worthless. You fight on with bare hands.`); c.wpn = {n:'Bare hands', d:1, a:0}; }
  { const w = c.wpn || {}; if(w.brk && (!w.brk.edged || f.edged) && f.turn > num(w.brk.after)){ if(!savingRoll(c, w.brk.lvl, w.brk.attr)){ say(c, `${w.n} breaks!${w.brk.edged?' (against an edged weapon)':''} You fight on with bare hands.`); c.wpn = {n:'Bare hands', d:1, a:0}; } } }
  if(c.wpn && c.wpn.heal && num(c.at.CON) < num(c.max.CON)){ const g = Math.min(c.wpn.heal, num(c.max.CON) - num(c.at.CON)); c.at.CON = num(c.at.CON) + g; say(c, `${c.wpn.n} heals you ${g}. CON ${c.at.CON}.`); }
  if(f.foeFree1 && f.turn===1){ const m = foeRoll(c, f); if(f.firstMinus){ m.t = Math.max(0, m.t - num(c.g.flags[f.firstMinus])); } const h = hurt(c, m.t); rec(`${f.name} strikes first`, m.r, 6, m.adds); const line = `${f.name} strikes before you can draw: ${m.t}, you take ${h}. CON ${c.at.CON}.`; say(c, line); f.log.unshift(line); return afterRound(c, f, h); }
  if(f.free1 && f.turn===1){ const y = youRoll(c, f); damageFoes(f, y.t); rec('Your first strike', y.r, 6, y.adds); const line = `First strike: you deal ${y.t} straight off its CON. Foe ${alive(f).reduce((a,x)=>a+x.mr,0)}.`; say(c, line); f.log.unshift(line); shatter(c, f, y.t); syncFlag(c, f); if(f.ambushFlag && !f.foes.some(x=>x.mr>0)) c.g.flags[f.ambushFlag] = true; return afterRound(c, f, 0); }
  if(f.special==='blind'){
    f.blindSR = false;
    const y = youRoll(c, f), n = Math.floor(y.t/2); damageFoes(f, n); rec('Flailing in the dark', y.r, 6, y.adds);
    const line = `Round ${f.turn}: you flail for ${y.t}, half counts: ${n}. It has ${alive(f).reduce((a,x)=>a+x.mr,0)} left.`; say(c, line); f.log.unshift(line); return afterRound(c, f, 0);
  }
  if(f.special==='dodgeSR'){
    if(f.dsrOk){ const y = youRoll(c, f); damageFoes(f, y.t); rec('Dodge and strike', y.r, 6, y.adds); const line = `Round ${f.turn}: you dodge and strike for ${y.t}. ${f.name} has ${alive(f).reduce((a,x)=>a+x.mr,0)} left.`; say(c, line); f.log.unshift(line); return afterRound(c, f, 0); }
    say(c, 'You fail to dodge, so you trade blows.');
  }
  if(f.preSR && f.preTurn!==f.turn){ if(!savingRoll(c, f.preSR.lvl||1, f.preSR.attr)){ say(c, f.preSR.say || 'You miss your saving roll.'); if(f.preSR.hits){ const h = hurt(c, f.preSR.hits, true); f.log.unshift(`Round ${f.turn}: you are caught and take ${h}.`); if(checkDeath(c)) return; } else { c.g.fight = null; c.g.q.shift(); return enter(c, f.preSR.fail); } } }
  if(f.foeSR && f.foeTurn!==f.turn){ const r = daro(), tot = sum(r) + num(f.foeSR.val), need = 15 + 5*num(f.foeSR.lvl), fum = r.length===2 && r[0]+r[1]===3; rec(f.foeSR.label || `${f.name}'s saving roll`, r, 6, num(f.foeSR.val), (tot>=need && !fum) ? 'Made it' : 'Missed');
    if(tot < need || fum){ say(c, `${f.foeSR.label || f.name+'\'s saving roll'}: ${tot}, needed ${need}. ${f.foeSR.say || 'He falls!'}`); for(const x of f.foes) x.mr = 0; f.fellWin = true; }
    else say(c, `${f.foeSR.label || f.name+'\'s saving roll'}: ${tot}, needed ${need}. He keeps his footing.`); }
  if(f.youSR && f.youTurn!==f.turn){ if(f.youSR.to && !f.youSR.pass) f.youSR.pass = [{t:'goto', to:f.youSR.to}]; normLv(c, f.youSR); const x = srDo(c, f.youSR.lvl||1, f.youSR.attr||'LK'); if(x.ok && f.youSR.pass){ akSync(c, f); c.g.fight = null; c.g.q.shift(); c.g.q.unshift(...f.youSR.pass); return run(c); } if(!x.ok && f.youSR.pass){ } else if(!x.ok){ if(f.youSR.halve){ f.halfNow = true; say(c, f.youSR.say || 'You are off balance: your attack is halved this round.'); } else { c.g.fight = null; c.g.q.shift(); c.g.q.unshift(...(f.youSR.fail||[])); return run(c); } } }
  if(f.fellWin){ return afterRound(c, f, 0); }
  if(f.poison){ const h = f.poison; c.at.CON = num(c.at.CON) - h; say(c, `The poison in you costs ${h} CON.`); if(checkDeath(c)) return; }
  if(f.regenYou && num(c.at.CON) < num(c.max.CON)){ c.at.CON = Math.min(num(c.max.CON), num(c.at.CON) + 2); }
  if(f.special==='tire'){ for(const x of f.foes){ if(x.fa0==null) x.fa0 = x.fa; x.fa = Math.max(0, x.fa0 - 5*(f.turn-1)); } }
  if(f.regen){ for(const x of alive(f)){ if(x.mr < x.mr0){ const g = Math.min(x.mr0 - x.mr, rollExpr(f.regen).t); x.mr += g; } } }
  if(f.special==='chimera' && !c.g.flags.immune){ c.at.CON = num(c.at.CON) - 10; say(c, 'Its poison breath costs you 10 CON.'); if(checkDeath(c)) return; }
  if(f.special==='roach' && f.roachAt && f.turn > f.roachAt && !c.g.flags.immune){ say(c, 'The cockroach poison takes hold: you pass out, and it kills you.'); c.at.CON = 0; checkDeath(c); return; }
  if(c.g.flags.deadly && !f.ak) return deadlyRound(c, f);
  const y = youRoll(c, f), m = foeRoll(c, f);
  f.ht = {turn: f.turn, you: y.t, them: m.t};
  if(f.lostTurn){ y.t = 0; }
  if(f.ao && f.ao.minus){ y.t = Math.max(0, y.t - f.ao.minus); }
  if(f.ao && f.ao.halfArmor){ c.g.mods.armHalf = true; }
  if(f.ak){ akDD(c, f); if(num(c.g.akDemon) > 0){ const d = T.monDice(c, c.g.akDemon, c.g.akDemon), a = T.monAdds(c, c.g.akDemon, f.turn), r = roll(d), t = sum(r) + a; rec('Your demon', r, 6, a, '', {name:f.name, dice:m.r, adds:m.adds, tot:m.t, you:t}); if(t > m.t){ damageFoes(f, t - m.t); } else if(m.t > t){ c.g.akDemon = Math.max(0, c.g.akDemon - (m.t - t)); } const line = `Round ${f.turn}: your demon ${t} vs ${f.name} ${m.t}. Demon MR ${c.g.akDemon}.`; say(c, line); f.log.unshift(line); syncFlag(c, f); if(c.g.akDemon <= 0){ say(c, 'Your demon is slain.'); akSync(c, f); c.g.fight = null; c.g.q.shift(); c.g.q.unshift({t:'akRet', part:2}); return run(c); } return afterRound(c, f, 0); } }
  if(f.akMode){ const r = akRound(c, f, y, m); if(r !== undefined) return r; }
  if(c.g.dis && c.g.dis.pneu){ const r = d6(); if(r + 1 <= f.turn){ y.t = Math.floor(y.t / r); say(c, `Pneumonia: your roll is divided by ${r}.`); } }
  if(perk(c,'invis') && f.turn % 2 === 1){ m.t = Math.floor(m.t/2); }
  if(f.silent && f.silentOk){ m.t = Math.floor(m.t/2); say(c, 'You move silently: their attack is halved.'); }
  if(f.invisOdd && f.turn % 2 === 1){ y.t = Math.floor(y.t/2); }
  if(f.foeKO && f.foes.some(x=>x.mr>0)){ /* foe cannot be killed: stops at 1 */ }
  if(f.special==='mutual'){ damageFoes(f, y.t); c.at.CON = num(c.at.CON) - m.t; const line = `Round ${f.turn}: you carve ${y.t}, he carves ${m.t}. Foe ${alive(f).reduce((a,x)=>a+x.mr,0)}, your CON ${c.at.CON}.`; rec('Combat round', y.r, 6, y.adds, '', {name:f.name, dice:m.r, adds:m.adds, tot:m.t, you:y.t}); say(c, line); f.log.unshift(line); syncFlag(c, f); if(num(c.at.CON) <= 0 && !f.foes.some(x=>x.mr>0) && c.wpn && c.wpn.sure){ c.at.CON = 1; } return afterRound(c, f, m.t); }
  if(c.g.mods.drainer){ m.t -= m.adds; m.adds = 0; }
  if(f.autoHit){ const r = roll(Math.max(1, num(c.wpn.d))); const n = sum(r) + num(c.wpn.a); damageFoes(f, n); rec('Your weapon', r, 6, num(c.wpn.a)); const line = `Round ${f.turn}: you hit for ${n}. ${f.name} has ${alive(f).reduce((a,x)=>a+x.mr,0)} left.`; say(c, line); f.log.unshift(line); syncFlag(c, f); return afterRound(c, f, 0); }
  if(f.noHarm && m.t > y.t){ m.t = y.t; }
  if(f.special==='swapAdds' && m.six){ const ya = y.adds, ma = m.adds; y.t += ma - ya; m.t += ya - ma; say(c, `Spite: the ${f.name.toLowerCase()} swap their adds with yours this round.`); }
  if(f.fire){ f.fire = false; y.t += 100; const h = hurt(c, 50); say(c, `Your fireball adds 100, and you take ${h} of it yourself.`); if(checkDeath(c)) return; }
  if(f.blink){ f.blink = false; m.t = Math.min(m.t, y.t); say(c, 'You blink out of existence: nothing can touch you this round.'); }
  if(f.downNow){ y.t = Math.floor(y.t/2); f.downNow = false; }
  if(f.dark){ const pa = ttAdds(c); if(pa > 0){ y.t -= pa; y.adds -= pa; } }
  let line = `Round ${f.turn}: you ${y.t} vs ${f.name} ${m.t}. `, took = 0;
  if(f.special==='widow'){
    if(m.t - y.t >= 10){ rec('Combat round', y.r, 6, y.adds, '', {name:f.name, dice:m.r, adds:m.adds, tot:m.t, you:y.t}); say(c, line + 'It beats you by 10 or more: you are bitten.'); return finish(c, 'dead'); }
    const n = y.t*2; damageFoes(f, n); line += `Its bite misses; your blows land double: ${n}. Foe ${alive(f).reduce((a,x)=>a+x.mr,0)}.`;
    rec('Combat round', y.r, 6, y.adds, '', {name:f.name, dice:m.r, adds:m.adds, tot:m.t, you:y.t}); say(c, line); f.log.unshift(line); syncFlag(c, f); return afterRound(c, f, 0);
  }
  const spite = T.R(c).spite;
  if(y.t > m.t){ let n = spite ? Math.max(y.t - m.t, y.six) : y.t - m.t; if(c.wpn && c.wpn.dmgMul) n *= c.wpn.dmgMul; if(f.aoNoDmg){ n = 0; line += 'Your roll only holds it off. '; } if(c.wpn && c.wpn.win4){ const r4 = roll(4); n += sum(r4); line += `Your club sends it flying (+${sum(r4)}). `; } damageFoes(f, n); line += `You deal ${n}.`; if(f.wombat && !f.noPoison && n >= 5){ const k = Math.floor((n-5)/2); if(k > 0){ f.stun = Math.max(num(f.stun), k); line += ` The Wombat Venom freezes it for ${k} more round${k>1?'s':''}.`; } else line += ' The Wombat Venom freezes it for this round.'; } if(n > 0) f.drew = true; if(c.wpn && c.wpn.blood){ f.bloodNext = n; line += ` ${c.wpn.n} feeds you ${n} ST for next round.`; } f.lossStreak = 0; if(c.g.mods.venom) f.venomOn = true; shatter(c, f, n);
    if(spite && m.six){ took = hurt(c, m.six, true); line += ` Its ${m.six} spite ${m.six===1?'die':'dice'} get through your armor: ${took} off your CON.`; } }
  else if(m.t > y.t){ if(f.ak && c.wpn && c.wpn.always){ const k = sum(y.r); damageFoes(f, k); line += `Hellslice's demon still bites for ${k}. `; } f.lossStreak = num(f.lossStreak) + 1; if(f.lossStreak >= 3 && hasItem(c,'robes') && !c.g.robesLost){ c.g.robesLost = true; c.g.mods.armor = num(c.g.mods.armor) - 200; say(c, 'Beaten three rounds running: you are overpowered and the robes stop protecting you.'); } let n = m.t - y.t; if(f.foeDouble) n *= 2; if(f.pierce){ const hh = hurt(c, n, true); if(hh) c.g.akHits = true; line += `${f.name} gets ${hh} straight through your armor.`; rec('Combat round', y.r, 6, y.adds, '', {name:f.name, dice:m.r, adds:m.adds, tot:m.t, you:y.t}); say(c, line); f.log.unshift(line); syncFlag(c, f); return afterRound(c, f, hh); } if(perk(c,'duo') && !f.magicFoe){ const rf = Math.floor(n/2); if(rf){ damageFoes(f, rf); n -= rf; line += `Your shield throws ${rf} back. `; } } if(c.wpn && c.wpn.sure){ const sd = sum(y.r); damageFoes(f, sd); line += `Your flame dagger still burns in for ${sd}. `; } if(c.wpn && c.wpn.usword){ damageFoes(f, y.t); const sv = Math.min(n, y.t); n -= sv; line += `${c.wpn.n} still lands ${y.t} and takes ${sv} for you. `; } let through = Math.max(0, n - armor(c));
    if(through && perk(c,'yuurrk') && !f.magicFoe){ const ab = Math.min(100, through); through -= ab; line += `The Yuurrk absorbs ${ab}. `; }
    if(through && perk(c,'charm30') && !f.magicFoe){ if(c.charmLeft==null) c.charmLeft = 30; const ab = Math.min(c.charmLeft, through); if(ab){ c.charmLeft -= ab; through -= ab; line += `Your charm wards off ${ab} (${c.charmLeft} left). `; } }
    if(f.armorOnce && f.turn > 1 && armor(c)){ through = n; }
    if(f.venomYou && f.bitten){ through *= 2; }
    took = spite ? Math.max(through, Math.min(m.six, n)) : through;
    if(f.venomDEX && took > 0){ c.at.DEX = num(c.at.DEX) - f.venomDEX; c.g.trip.push({a:'DEX', d:-f.venomDEX}); line += `The venom costs you ${f.venomDEX} DEX (now ${c.at.DEX}). `; }
    if(f.venomYou && took > 0 && !f.bitten){ f.bitten = true; line += 'Its venom is in you: from now on its bites do double. '; }
    if(c.g.dis && c.g.dis.osteo){ const ab = Math.max(0, Math.min(n, armor(c)) ); if(ab > 0){ c.at.ST = num(c.at.ST) - ab; line += `Osteomyelitis: the shock costs ${ab} ST. `; if(num(c.at.ST) < 0){ c.at.CON = 0; } else { const mm = margin(c, 1, 'ST'); if(!mm.ok){ if(f.water){ line += 'You pass out from the pain and drown. '; c.at.CON = 0; } else { f.koLeft = mm.miss; line += `You pass out for ${mm.miss} rounds. `; } } } } }
    c.at.CON = num(c.at.CON) - took; line += `You take ${took}${armor(c)?' after armor':''}${spite && m.six > through ? ' (spite damage ignores armor)' : ''}.`;
    if(spite && y.six){ damageFoes(f, y.six); line += ` Your ${y.six} spite ${y.six===1?'die':'dice'} still hurt it.`; } }
  else { line += 'Even.'; if(c.wpn && c.wpn.sure){ const sd = sum(y.r); damageFoes(f, sd); line += ` Your flame dagger burns in for ${sd}.`; } if(spite && (y.six || m.six)){ if(y.six) damageFoes(f, y.six); if(m.six){ took = hurt(c, m.six, true); } line += ` Spite: you deal ${y.six}, take ${m.six}.`; } }
  if(c.g.potion){ c.at.CON = num(c.at.CON)-1; line += ' The potion costs you 1 CON.'; }
  const left = alive(f).reduce((a,x)=>a+x.mr,0);
  f.stall = (took===0 && left===before) ? num(f.stall)+1 : 0;
  line += ` Foe ${left}, your CON ${c.at.CON}.`;
  rec('Combat round', y.r, 6, y.adds, `${f.name}: ${m.r.join(' ')} +${m.adds}`, {name:f.name, dice:m.r, adds:m.adds, tot:m.t, you:y.t});
  if(f.ao && f.ao.brk && c.wpn && c.wpn.n!=='Bare hands' && !(c.wpn.magic || c.wpn.ench)){ const r = d6(); rec(`Does your ${c.wpn.n} break on its hide? (1-3 breaks)`, [r], 6, 0); if(r <= 3){ line += ` Your ${c.wpn.n} breaks on its stony hide!`; c.wpn = {n:'Bare hands', d:1, a:0}; f.aoDrawAt = f.turn + 1; } }
  f.lastSix = m.six; f.lastRes = y.t > m.t ? 'won' : m.t > y.t ? 'lost' : 'even'; f.lastDmg = before - left;
  if(c.wpn && c.wpn.extra && alive(f).length){ const x = rollExpr(c.wpn.extra); damageFoes(f, x.t); line += ` Your ${c.wpn.n} burns for ${x.t} more.`; }
  if(hasItem(c,'fred') && num(c.g.flags.teeth) < 32 && alive(f).length){ const x = rollExpr('1d6+1'); c.g.flags.teeth = num(c.g.flags.teeth) + 1; damageFoes(f, x.t); line += ` Fred spits a tooth for ${x.t}.`; }
  if(m.six && f.special==='trolls'){ f.bonusDie = 1; line += ' Their spite gives them an extra die next round.'; }
  if(m.six && f.special==='bat'){ for(const x of f.foes) if(x.mr>0) x.mr = x.mr0; line += ' Its spite restores it to full strength!'; }
  if(m.six && f.special==='wasp' && !f.halveAdds){ f.halveAdds = true; line += ' You are stung: your adds are halved for the rest of the fight.'; }
  if(m.six && f.special==='bander'){ for(let i=0;i<m.six;i++){ c.gold = Math.floor(num(c.gold)/2); } line += ` It steals half your gold${m.six>1?' '+m.six+' times':''}.`; }
  if(m.six && f.special==='serpent'){ f.poison = num(f.poison) + m.six; line += ` Its poison will cost you ${f.poison} each round from now on.`; }
  if(m.six && f.special==='rider' && f.foes.some(x=>x.mr<x.mr0) && alive(f).length){ line += ' He takes your dismay as his chance and flees.'; f.fled = true; f.foes.forEach(x=>{ x.mr = 0; x.scared = true; }); }
  if(m.six && f.special==='jabber'){ if(!savingRoll(c, 1, 'DEX')){ c.at.CON = num(c.at.CON) - 3; const eq = []; if(c.wpn && c.wpn.n!=='Bare hands') eq.push(['wpn', c.wpn.n]); if(c.arm && c.arm.n && c.arm.n!=='None') eq.push(['arm', c.arm.n]); if(c.sh && c.sh.n && c.sh.n!=='None') eq.push(['sh', c.sh.n]); for(const it of c.g.items) if(it.worn) eq.push(['item:'+it.id, it.name]);
      line += ' Its poison claws take 3 CON.'; if(eq.length===1){ line += ` They destroy your ${eq[0][1]}.`; jabKill(c, eq[0][0]); } else if(eq.length) f.jabPick = eq; } }
  if(f.knock && m.six >= f.knock){ f.downNow = true; line += ` It rolled ${m.six} sixes and knocks you down: your total is halved next round.`; }
  say(c, line); f.log.unshift(line); syncFlag(c, f);
  afterRound(c, f, took);
}
function syncFlag(c, f){ if(f.flag) c.g.flags[f.flag] = alive(f).reduce((a,x)=>a+x.mr,0); }
function shatter(c, f, dealt){ if(f.special==='tav' && dealt>0 && !(c.wpn && c.wpn.magic) && c.wpn.n!=='Bare hands'){ const old = c.wpn.n; const W = c.g.items.filter(i => i.weapon), nx = W.find(i => i.weapon.magic) || W[0]; if(nx){ c.wpn = Object.assign({}, nx.weapon); c.g.items = c.g.items.filter(i => i!==nx); say(c, `Your ${old} shatters on ${f.name}. You draw your ${c.wpn.n}.`); } else { say(c, `Your ${old} shatters on ${f.name}. You fight on with bare hands: 1 die plus your adds.`); c.wpn = {n:'Bare hands', d:1, a:0}; } } }
function spellRound(c, k){
  const f = c.g.fight; if(!f || !canCast(c,k)) return; f.usedSpell = true;
  f.turn++; const ok = payCast(c, k), d = ok ? spellDamage(c, k) : 0, x = alive(f)[0];
  if(x) damageFoes(f, d);
  let line = `Round ${f.turn}: ${SPELLS[k].n} does ${d} hits. Foe ${alive(f).reduce((a,x)=>a+x.mr,0)}.`, took = 0;
  if(alive(f).length && !(f.free1 && f.turn===1) && !(num(f.freeCasts) >= f.turn)){ const m = foeRoll(c, f); took = hurt(c, m.t); line += ` It hits back for ${m.t}: you take ${took}. CON ${c.at.CON}.`; rec(`${f.name} strikes back`, m.r, 6, m.adds); }
  say(c, line); f.log.unshift(line); syncFlag(c, f); afterRound(c, f, took);
}
function akSync(c, f){ if(!f.ak || !c.g.akf) return; const live = c.g.akf.foes.filter(x => num(x.mr) > akDownAt(c, x)); f.foes.forEach((x,i) => { if(live[i]) live[i].mr = x.mr; }); for(const x of f.foes) if(x.mr > 0 && x.mr <= akDownAt(c, x)) x.mr = 0; }
function akPreList(c, f, turn){ const M = f.akMode, nf = Math.max(1, num(c.g.flags.nf)), lv = turn * nf;
  if(M==='dwarf') return [[lv, num(c.at.LK) >= num(c.at.DEX) ? 'LK' : 'DEX']];
  if(M==='hobbit') return [[nf, 'LK']];
  if(M==='ape' || M==='ogre') return [[lv, 'LK']];
  if(M==='orc') return [[2*nf, book(c).akOrcAttr || 'DEX']];
  if(M==='troll') return [[lv, 'CON']];
  if(M==='giant') return [[lv, 'ST'], [lv, 'DEX']];
  return []; }
function akPreNeed(c, f){ if(!f.akMode || c.g.flags.deadly) return false; const L = akPreList(c, f, f.turn+1); if(!L.length) return false; return f.akPreTurn!==f.turn+1 || num(f.akRes && f.akRes.length) < L.length; }
function akRound(c, f, y, m){ const M = f.akMode, nf = Math.max(1, num(c.g.flags.nf)), lv = f.turn * nf; const P = i => { const L = akPreList(c, f, f.turn); return (f.akPreTurn===f.turn && f.akRes && f.akRes[i]) || (L[i] ? margin(c, L[i][0], L[i][1]) : null); };
  if(M==='dwarf'){ const x = P(0); if(!x.ok){ const h = hurt(c, x.miss, true); c.g.akHits = true; say(c, `Missed by ${x.miss}: you take ${h}. CON ${c.at.CON}.`); if(checkDeath(c)) return null; } return undefined; }
  if(M==='hobbit'){ const x = P(0); if(!x.ok){ const h = hurt(c, x.miss, true); c.g.akHits = true; say(c, `A lucky slash: ${h} off your CON. CON ${c.at.CON}.`); if(checkDeath(c)) return null; } return undefined; }
  if(M==='ape'){ const x = P(0); if(!x.ok){ const h = hurt(c, x.miss, true); c.g.akHits = true; if(c.arm && num(c.arm.h)){ c.arm.h = Math.max(0, num(c.arm.h) - x.miss); } say(c, `It gets you anyway: ${h} off CON${c.arm&&c.arm.n!=='None'?' and armor':''}. CON ${c.at.CON}.`); if(checkDeath(c)) return null; } return undefined; }
  if(M==='orc'){ const x = P(0); if(!x.ok){ const h = hurt(c, x.miss, true); c.g.akHits = true; say(c, `You slip: ${h} off your CON. CON ${c.at.CON}.`); if(checkDeath(c)) return null; }
    for(const o of alive(f)){ const dx = num(o.at && o.at.DEX), r = daro(), tot = sum(r) + dx, need = 15 + 10*nf; if(tot < need || (r.length===2 && r[0]+r[1]===3)){ const k = Math.max(1, need - tot); o.mr = Math.max(0, o.mr - k); say(c, `An orc slips (${tot} against ${need}): ${k} off its CON.`); } }
    return undefined; }
  if(M==='troll'){ if(P(0).ok){ damageFoes(f, y.t); const line = `Round ${f.turn}: you keep clear and hit for ${y.t}.`; rec('Combat round', y.r, 6, y.adds); say(c, line); f.log.unshift(line); syncFlag(c, f); return afterRound(c, f, 0); } say(c, 'You tire: the Troll catches you this round.'); return undefined; }
  if(M==='giant'){ const a = P(0).ok, b = P(1).ok; if(a && b){ damageFoes(f, y.t); const line = `Round ${f.turn}: you dodge the club and land ${y.t}.`; rec('Combat round', y.r, 6, y.adds); say(c, line); f.log.unshift(line); syncFlag(c, f); return afterRound(c, f, 0); } say(c, 'You could not dodge it this round.'); return undefined; }
  if(M==='ogre'){ const x = P(0); rec('Combat round', y.r, 6, y.adds, '', {name:f.name, dice:m.r, adds:m.adds, tot:m.t, you:y.t});
    if(x.ok){ damageFoes(f, y.t); const line = `Round ${f.turn}: the club misses you; you land ${y.t}.`; say(c, line); f.log.unshift(line); syncFlag(c, f); return afterRound(c, f, 0); }
    const n = Math.max(m.t - y.t, x.miss), h = hurt(c, n); if(h) c.g.akHits = true; if(y.t > m.t) damageFoes(f, y.t - m.t); const line = `Round ${f.turn}: the club lands: ${n} hits, you take ${h}.${y.t>m.t?` You still get ${y.t-m.t} on it.`:''} CON ${c.at.CON}.`; say(c, line); f.log.unshift(line); syncFlag(c, f); return afterRound(c, f, h); }
  if(M==='croc'){ if(num(c.at.CON) < num(f.start)) { y.t = Math.floor(y.t/2); } return undefined; }
  return undefined; }
const essOf = c => Math.floor(['ST','CON','DEX','SPD','IQ','LK','WIZ','CHR'].reduce((a,k) => a + num(c.at[k]), 0) / 8);
const essLv = e => Math.max(1, Math.ceil(num(e) / 20));
function deadlyRound(c, f){
  if(f.ao && f.ao.griffin){ f.gL = num(f.gL) || 1; if(savingRoll(c, f.gL, 'SPD')){ const y = youRoll(c, f); damageFoes(f, y.t); rec('You strike unopposed', y.r, 6, y.adds); const line = `Round ${f.turn}: you dodge (L${f.gL} on Speed) and strike for ${y.t}. It has ${alive(f).reduce((a,x)=>a+x.mr,0)} left.`; f.gL++; say(c, line); f.log.unshift(line); syncFlag(c, f); return afterRound(c, f, 0); } say(c, 'You miss your Speed roll: you both have a chance to hit.'); }
  const foes = alive(f), eOf = x => x.ess!=null ? x.ess : Math.floor(num(x.mr)/2), fe = foes.reduce((a, x) => a + eOf(x), 0), ye = essOf(c), L = foes.length * Math.max(...foes.map(x => essLv(eOf(x))));
  let line = `Round ${f.turn}: your Essence ${ye}, theirs ${fe}. `, took = 0;
  c.at.ESS = ye; let mine; try { mine = srDo(c, L, 'ESS'); } finally { delete c.at.ESS; }
  if(mine.ok){ const y = youRoll(c, f); let n = y.t; if(c.wpn && c.wpn.dmgMul) n *= c.wpn.dmgMul; rec('Your damage', y.r, 6, y.adds); damageFoes(f, n); line += `You hit for ${n}. `; } else line += 'You miss. ';
  const live = alive(f); if(live.length){ const FL = essLv(ye); for(const x of live){ const e = eOf(x), r = daro(), need = 15 + 5*FL, fum = r.length===2 && r[0]+r[1]===3, ok = !fum && sum(r) + e >= need;
      rec(`${f.name} attacks (Essence ${e}, L${FL})`, r, 6, e, ok ? 'Made it' : 'Missed');
      if(!ok){ line += `${f.name} misses. `; continue; }
      const sL = essLv(e), best = ['ST','CON','DEX','LK','IQ','SPD'].filter(k => c.at[k]!=null).reduce((a,k) => num(c.at[k]) > num(c.at[a]) ? k : a, 'ST');
      if(savingRoll(c, sL, best)){ line += `You stunt out of the way (L${sL} on ${best}). `; continue; }
      const d = T.monDice(c, x.mr, x.mr0), a = x.fd!=null ? x.fa : T.monAdds(c, x.mr, f.turn), rr = roll(x.fd!=null ? x.fd : d), h = hurt(c, sum(rr) + a); took += h; rec(`${f.name}'s damage`, rr, 6, a); line += `It hits you for ${sum(rr)+a}: ${h} after armor. `; } }
  line += `Foe ${alive(f).reduce((a,x)=>a+x.mr,0)}, your CON ${c.at.CON}.`; say(c, line); f.log.unshift(line); f.lastRes = mine.ok ? 'won' : 'lost';
  syncFlag(c, f); if(checkDeath(c)) return; return afterRound(c, f, took);
}
function afterRound(c, f, took){
  if(f.ao && f.ao.venomAdds && num(took) > 0){ c.g.mods.adds = num(c.g.mods.adds) - num(took); say(c, `The venom costs you ${took} combat add${took>1?'s':''} (${num(c.g.mods.adds)} in all).`); }
  if(f.ao){ const dead = f.foes.filter(x => x.mr <= 0).length; c.g.flags.aoKills = dead; if(f.ao.fleeAfter && dead > f.ao.fleeAfter && f.foes.some(x => x.mr > 0)){ say(c, `With ${dead} of them down, the rest flee.`); f.foes.forEach(x => { x.mr = 0; }); } }
  if(f.regen){ for(const x of f.foes) if(num(x.mr) > 0 && num(x.mr) < num(x.mr0)){ const g = Math.min(f.regen==='tenth' ? Math.floor(num(x.mr0)/10) : f.regen==='tenthCur' ? Math.floor(num(x.mr)/10) : num(f.regen), num(x.mr0) - num(x.mr)); if(g <= 0) continue; x.mr = num(x.mr) + g; say(c, `${x.name || f.name} regenerates ${g}.`); } }
  if(f.snap){ let hit = false; f.foes.forEach((x,i) => { if(x.mr < f.snap[i]) hit = true; x.mr = f.snap[i]; }); f.snap = null; if(hit) say(c, 'Your blows do it no harm: only an enchanted weapon can wound it.'); }
  if(f.ak && c.wpn && c.wpn.stPerTurn==='level'){ const d = Math.max(1, T.lvl(c)); c.at.ST = Math.max(0, num(c.at.ST) - d); say(c, `The Heavy Flail costs you ${d} ST. ST ${c.at.ST}.`); }
  if(f.ak && c.wpn && typeof c.wpn.minST==='number' && num(c.at.ST) < c.wpn.minST){ const d = c.wpn.minST - num(c.at.ST); c.at.ST = Math.max(0, num(c.at.ST) - d); say(c, `Your ${c.wpn.n} is too heavy for you: you tire and lose ${d} ST. ST ${c.at.ST}.`); }
  if(f.poisonFlag && f.foes.some(x => x.mr > 0)){ const n = num(c.g.flags[f.poisonFlag]) + num(f.poisonAdd); c.at.CON = num(c.at.CON) - n; say(c, `The venom costs you ${n} CON. CON ${c.at.CON}.`); }
  if(f.poisonTick && f.foes.some(x => x.mr > 0)){ const x = rollExpr(f.poisonTick); c.at.CON = num(c.at.CON) - x.t; rec('The venom', x.r, 6, x.t - sum(x.r)); say(c, `The venom costs you ${x.t} CON. CON ${c.at.CON}.`); }
  if(f.ak){ akSync(c, f); if(took) c.g.akHits = true; const B = c.g.akBuy; if(took && B && B.pb && B.pb.left){ const PB = book(c).akPB || {}; B.pb.n = Math.max(0, num(B.pb.n || 1) - 1); B.pb.left = B.pb.n > 0; const g = Math.min(PB.all ? 9999 : 10, num(c.max.CON) - num(c.at.CON)); if(g > 0){ c.at.CON = num(c.at.CON) + g; say(c, `Your bought Poor Baby heals ${g}. CON ${c.at.CON}.`); } } }
  if(f.silent && num(took) > 0){ f.silentLvl = num(f.silentLvl) + 1; }
  if(f.akMode==='croc' && num(c.at.CON) > 5 && f.foes.some(x=>x.mr>0)) f.crocDue = f.turn;
  if(f.koAt && num(c.at.CON) <= f.koAt && num(c.at.CON) > 0){ c.at.CON = f.koAt; say(c, f.koSay || `Your CON is down to ${f.koAt}: they take you alive.`); c.g.fight = null; c.g.q.shift(); c.g.q.unshift(...(f.lose||[])); return run(c); }
  if(f.sonicFoe && f.turn===2 && c.arm && num(c.arm.h)){ say(c, `The sonic sword shatters your ${c.arm.n}.`); c.arm = {n:'None', h:0}; }
  if(c.wpn && c.wpn.sonic && f.turn===2 && f.foes.some(x=>num(x.ar)>0)){ f.foes.forEach(x => x.ar = 0); say(c, 'Your sonic sword shatters their armor.'); }
  if(c.wpn && c.wpn.vamp && f.foes.some(x=>x.mr>0)){ if(f.drew){ const x = alive(f)[0]; if(x){ const k = x.fd!=null ? 1 : 5; x.mr = Math.max(0, x.mr - k); say(c, `The vampire sword drains ${k} from ${f.name}.`); } } if(num(took) > 0) c.g.flags.vampSick = true; if(c.g.flags.vampSick){ c.at.CON = num(c.at.CON) - 1; say(c, `Wounded, the sword drains you too: 1 CON. CON ${c.at.CON}.`); } }
  if(f.ko2 && num(c.at.CON) < 2){ c.at.CON = 2; say(c, 'You are knocked out.'); c.g.fight = null; c.g.q.shift(); c.g.q.unshift(...(f.lose||[])); return run(c); }
  f.took = num(f.took) + num(took); if(f.tookFlag) c.g.flags[f.tookFlag] = num(c.g.flags[f.tookFlag]) + num(took);
  if(f.maxRounds && f.turn >= f.maxRounds && f.foes.some(x=>x.mr>0)){ c.g.fight = null; c.g.q.shift(); say(c, 'The fight has gone on too long.'); return enter(c, f.overRounds); }
  if(f.spiteEnd && f.lastSix && f.foes.some(x=>x.mr>0)){ say(c, `${f.name} vanishes and the fight is over.`); f.foes.forEach(x=>{ x.mr = 0; x.scared = true; }); }
  if(f.fleeAt && f.foes.some(x=>x.mr>0) && alive(f).reduce((a,x)=>a+x.mr,0) <= f.fleeAt){ say(c, `${f.name} flees.`); f.foes.forEach(x=>{ x.mr = 0; }); }
  if(f.special==='roach' && took>0 && !f.roachAt) f.roachAt = f.turn;
  if(f.after2 && f.turn===2 && !checkDeath(c) && f.foes.some(x=>x.mr>0)){ const his = f.foes.reduce((a,x)=>a+x.mr0-x.mr,0); syncFlag(c, f); c.g.fight = null; c.g.q.shift(); const b = f.took > his ? f.after2.lose : f.after2.win; say(c, f.took > his ? 'After two rounds you are losing.' : 'After two rounds he is losing.'); c.g.q.unshift(...b); return run(c); }
  if(f.special==='rabid' && took>0){ if(f.rabies==='triple'){ if(!c.g.flags.rabies){ c.g.flags.rabies = true; say(c,'The rabid dog bit you. You have rabies: from now on every hit you take is tripled.'); } } else { say(c,'The rabid dog bit you. Rabies takes you.'); return finish(c,'dead'); } }
  if(f.special==='snake' && took>0 && !f.venomRolled){ f.venomPending = true; }
  if(num(c.at.CON) <= 0 && c.wpn && c.wpn.sure && !f.foes.some(x=>x.mr>0)){ c.at.CON = 1; say(c, 'You both fall, but the flame dagger feeds you its life: CON 1.'); }
  if(f.hitsKill && num(took) > 0 && !c.g.flags.immune){ say(c, 'Its venom has no antidote. You die.'); c.at.CON = 0; }
  if(checkDeath(c)) return;
  if(f.killFlag){ c.g.flags[f.killFlag] = f.foes.filter(x=>x.mr<=0).length; }
  if(f.breakFree && f.foes.some(x=>x.mr>0) && num(f.lastDmg) >= Math.max(1, num(f.breakAt))){ syncFlag(c, f); c.g.fight = null; c.g.q.shift(); say(c, 'You hurt it, and it lets you go.'); return enter(c, f.breakFree); }
  if(f.rounds && f.turn >= f.rounds && f.foes.some(x=>x.mr>0)){ syncFlag(c, f); c.g.fight = null; c.g.q.shift(); const b = (f.after||{})[f.lastRes||'even'] || (f.after||{}).lost || []; say(c, f.lastRes==='won' ? 'You got the better of that round.' : f.lastRes==='lost' ? 'You got the worst of that round.' : 'Neither side got the better of that round.'); c.g.q.unshift(...(Array.isArray(b) ? b : [{t:'goto', to:b}])); return run(c); }
  if(c.g.mods.singing && alive(f).length && d6()===6){ const x = alive(f)[0]; x.mr = 0; x.scared = true; say(c,'Your sword sings and scares one foe away.'); }
  if(f.special==='thief' && !f.offered && f.foes[0].mr < f.foes[0].mr0 && f.foes[0].mr>0){ f.offered = true; c.g.pendOffer = true; say(c,'He offers to give up and let you pass.'); }
  if(f.foeKO && !f.foes.some(x => x.mr > 0)){ say(c, `${f.name} is knocked out at 1.`); }
  if(!f.foes.some(x => x.mr > 0)) win(c, f);
}
function win(c, f){
  const ap = f.apOverride!=null ? f.apOverride * f.foes.length : f.ap!=null ? f.ap : T.winAP(c, f.foes.filter(x=>!x.scared).reduce((a,x)=>a+x.mr0, 0));
  if(f.fled){ c.g.fight = null; c.g.q.shift(); c.g.q.unshift(...(f.fleeWin||f.win||[])); return run(c); }
  if(f.spellWin && !f.usedWeapon){ c.ap = num(c.ap) + ap; say(c, `${f.name} falls to your magic alone. +${ap} AP.`); c.g.fight = null; c.g.q.shift(); return enter(c, f.spellWin); }
  if(f.turn===1 && c.g.flags.zombie && !c.g.flags.zombieGone){ c.at.ST = num(c.at.ST) + 1; say(c, 'Won in the first round: your zombie rabbit feeds and your ST rises by 1.'); }
  c.ap = num(c.ap) + ap; say(c, `${f.name} defeated. +${ap} AP.`); (c.g.beat = c.g.beat || []).push(f.name); markK(c, 'fight');
  if(f.poisoned){ const b = num(c.at.ST); c.at.ST = Math.floor(b/2); c.g.trip.push({a:'ST', d:c.at.ST-b}); say(c,`Snake venom halves your ST until you leave: ${b} → ${c.at.ST}.`); }
  c.g.fight = null; c.g.q.shift(); if(c.g.slip){ c.g.slip = false; say(c, 'You pick up your weapon and wipe it clean.'); }
  { const w = c.wpn || {}; if(w.oneFight){ say(c, `${w.n} has served its one fight. It self-destructs.`); c.wpn = {n:'Bare hands', d:1, a:0}; } else if(w.afterSR && !savingRoll(c, w.afterSR.lvl, w.afterSR.attr)){ say(c, `${w.n} was broken in the fight.`); c.wpn = {n:'Bare hands', d:1, a:0}; } else if(w.afterSR) say(c, `${w.n} survived the fight.`); }
  const trStep = f.tr ? [{t:'trChance', tr:f.tr, magic:!!f.trMagic}] : [];
  const mate = f.special==='snake' ? [{t:'roll', d:'1d6', q:'Roll for the snake\'s mate: a 1 means it comes looking for you', tbl:{1:[{t:'snakeMate'}]}}] : [];
  if(f.special==='jelly'){ say(c,'You spend a turn cleaning the slime off your weapon.'); c.g.q.unshift({t:'wm', slip:true}); }
  const loot = f.loot ? [{t:'choose', q:`The ${f.name.toLowerCase()} had a ${f.loot.n} (${f.loot.d} dice; its adds were its own).${f.loot.req?' '+f.loot.req:''}`, o:[[`Take the ${f.loot.n}`, [{t:'wpn', w:{n:f.loot.n, d:f.loot.d, a:0}, keep:true}], null, null], ['Leave it', [], null, null]]}] : [];
  c.g.q.unshift(...trStep, ...loot, ...mate, ...(f.water && !f.noDisease ? [{t:'disease'}] : []), ...(f.win||[]));
  run(c);
}
function runAway(c){
  const f = c.g.fight;
  if(savingRoll(c,1,'LK')){ say(c,'You run for the exit.'); c.g.fight = null; return enter(c, book(c).rules.runTo); }
  const h = hurt(c, book(c).rules.runHits, true); f.noRun = true; say(c, `You fail to get away and take ${h} hits. Now you must fight it out.`); checkDeath(c);
}

/* ---------- custom sections ---------- */
/* ---------- Arena of Khazan: foes, odds, missiles, magic, prizes ---------- */
function akMissileWpnTest(c){ const isM = w => w && (w.missile || /bow|sling|javelin|dart|crossbow|arbalest|thunderstick|pistol|musket|spear|pilum|shuriken|throwing/i.test(w.n||'')); return isM(c.wpn) || c.g.items.some(i => i.weapon && isM(i.weapon)); }
function akMissileWpn(c){ const isM = w => w && (w.missile || /bow|sling|javelin|dart|crossbow|arbalest|thunderstick|pistol|musket|spear|pilum|shuriken|throwing/i.test(w.n||'')); if(isM(c.wpn)) return c.wpn; const it = c.g.items.find(i => i.weapon && isM(i.weapon)); return it ? it.weapon : {n:'missile', d:1, a:0}; }
function akWMul(c){ if(!c.g || !c.g.akf) return 1; const t = num(c.g.flags.turns) || 1, B = c.g.akBuy || {}, M = c.g.akMag || {}; let k = 1;
  const bl = c.wpn && c.wpn.n!=='Bare hands' && !/club|mace|hammer|staff|flail|bow|sling|natural|bare|fist/i.test(c.wpn.n||'');
  const on = o => o && t >= num(o.from) && t < num(o.from) + num(o.turns);
  if(bl && (on(B.vb) || on(M.vb))) k *= 2;
  if(on(B.wh) || on(M.wh)) k *= 3;
  if(B.za || M.za) k *= 3;
  return k; }
function akDD(c, f){ const B = c.g.akBuy || {}, M = c.g.akMag || {}, t = num(c.g.flags.turns); for(const o of [B.dd, M.dd]){ if(!o || !o.a) continue; if(o.base==null) o.base = num(c.at[o.a]);
    const end = num(o.from) + num(o.turns);
    if(t >= num(o.from) && t < end){ c.at[o.a] = o.base * 2; } else if(t === end){ c.at[o.a] = Math.floor(o.base / 2); } else if(t > end && !o.done){ c.at[o.a] = o.base; o.done = true; } } }
function akClear(c){ const fix = o => { if(o && o.a && o.base!=null && !o.done){ c.at[o.a] = o.base; } }; fix((c.g.akBuy||{}).dd); fix((c.g.akMag||{}).dd); c.g.akBuy = null; c.g.akMag = null; c.g.mods.akArm = false; c.g.akDemon = 0; }
function akWin(c, st){ const R = akRec(c), F = c.g.akf || {}, o = c.g.akOdds || {A:1, Y:1};
  R.wins = num(R.wins) + 1; R.fights = num(R.fights) + 1; if(F.cls==='monster') R.beat[F.type] = true;
  const b = num(c.g.flags.akBet); if(b){ const pay = Math.floor(b * o.A / o.Y); c.gold = num(c.gold) + pay; R.won = num(R.won) + pay; say(c, `Your bet of ${b} gp pays ${pay} gp at ${o.A} to ${o.Y}.`); c.g.flags.akBet = 0; }
  let ap = 0; if(F.cls==='beast' || F.cls==='monster') ap = (F.foes||[]).reduce((a,x)=>a+num(x.mr0),0); else if(F.cls==='wizard') ap = 100 * num(F.lvl); else ap = (F.foes||[]).reduce((a,x)=>a+num(x.at && x.at.ST)+num(x.at && x.at.CON),0);
  if(st.ap!=null) ap = st.ap; c.ap = num(c.ap) + ap; say(c, `You are the victor! +${ap} AP.`);
  const ratio = o.A / o.Y, half = !!c.g.flags.akHalf; c.g.flags.akHalf = false;
  const steps = [];
  if(ratio < 1){ steps.push({t:'money', n: half ? 50 : 100, unit:'gp'}); }
  else if(ratio <= 3){ steps.push({t:'choose', q:'Your prize: the odds were 1:1 to 3:1 against you.', o:[['Four dice × 100 gold pieces', [{t:'money', d:'4d6', mult: half ? 50 : 100, unit:'gp', label:'Your prize'}]], ['Any one weapon from the T&T weapons charts (not a gunne)', [{t:'num', q:'Its dice?', k:'pwd', min:1, max:30, btn:'OK', say:'Dice', then:[{t:'num', q:'And its adds (0 if none)?', k:'pwa', min:0, max:99, btn:'Take it', say:'Adds', then:[{t:'akPrize', kind:'weapon'}]}]}]]]}); }
  else if(ratio < 7){ steps.push({t:'money', d:'5d6', mult: half ? 50 : 100, unit:'gp', label:'Your prize'}, {t:'tgems', n:1}); }
  else { if(R.slave==='empire'){ steps.push({t:'note', x:'As an Arena slave you forfeit the right to a magic weapon.'}, {t:'money', d:'5d6', mult:100, unit:'gp', label:'Your prize instead'}); } else steps.push({t:'roll', sides:20, q:'Randomize between 1 and 20 for a magic weapon', set:'pw'}, {t:'akPrize', kind:'magic'}); }
  if(R.loan && !R.loanPaid){ steps.push({t:'note', x:'Now you pay the Arena for the weapons and armor it loaned you.'}, {t:'num', q:'What do they cost at the going rate in your rulebook (total gp)?', k:'loanCost', min:0, max:100000, btn:'Pay it', say:'You owe', then:[{t:'akSet', v:{loanPaid:true}}, {t:'loseFlagGold', k:'loanCost'}]}); }
  c.g.akOdds = null; c.g.q.unshift(...steps); }
function akPrize(c, st){ const R = akRec(c);
  if(st.kind==='weapon'){ const w = {n:'Prize weapon', d:num(c.g.flags.pwd), a:num(c.g.flags.pwa)}; c.g.items.push({id:Math.random().toString(36).slice(2,8), name:`Prize weapon (${w.d} dice${w.a?` + ${w.a}`:''})`, value:0, uses:1, weapon:w}); say(c, 'Name it from the charts: it is yours.'); return; }
  const T20 = book(c).PRIZES || [], i = Math.max(1, Math.min(20, num(c.g.flags.pw)));
  let given = []; try{ given = JSON.parse(localStorage.getItem('ak-prizes')||'[]'); }catch(e){}
  if(given.includes(i)){ say(c, `${i}: that prize has already been given away, so it is 1000 gold pieces.`); c.gold = num(c.gold) + 1000; return; }
  const P = T20[i-1]; if(!P) return; given.push(i); try{ localStorage.setItem('ak-prizes', JSON.stringify(given)); }catch(e){}
  if(P.w) c.g.items.push({id:Math.random().toString(36).slice(2,8), name:P.name, value:num(P.v), uses:1, weapon:Object.assign({n:P.name, magic:true}, P.w), note:P.note});
  else c.g.items.push({id:Math.random().toString(36).slice(2,8), name:P.name, value:num(P.v), uses:1, note:P.note, k:P.k});
  if(P.perk) (c.perks = c.perks||[]).push(P.perk);
  say(c, `${i}: ${P.name}. ${P.note||''}`); }
function akNext(c, st){ const R = akRec(c), n = num(R.fights);
  akClear(c); c.g.akf = null; c.g.flags.nf = 1;
  c.g.q.unshift(...(book(c).akNext ? book(c).akNext(c, R, n) : [])); }
/* what a spell does in the Arena (20B3), and where you go next (20B4 to 20B7) */
function akSpell(c, code, lvl, res){ const F = c.g.akf || {}, wiz = F.cls==='wizard', shog = F.type==='shoggoth', fx = book(c).akAfter || {};
  const after = took => wiz ? [{t:'goto', to:'27D'}] : shog ? [{t:'goto', to: took ? '33D' : '26A'}] : [{t:'akRet', part:4}];
  const win = [{t:'goto', to:'34A'}];
  if(res==='?'){ say(c, 'Khara Khang negates it: no effect.'); return shog ? [{t:'goto', to:'26A'}] : [{t:'akRet', part:4}]; }
  if(res==='@'){ return [{t:'note', x:'Tacky! Your spell killed your foe, but it was gross overkill. Your Arena winnings are confiscated and you are expelled for good.'}, {t:'akExpel'}]; }
  if(res==='!!'){ return [{t:'note', x:'The wall appears right in front of the charging elephant, and it knocks itself silly.'}, ...win]; }
  if(res==='%'){ say(c, 'The spell rebounds on you!');
    if(code==='TT'){ const n = lvl * num(c.at.IQ); c.at.CON = num(c.at.CON) - n; say(c, `Your own Take That You Fiend: ${n} hits. CON ${c.at.CON}.`); }
    else if(code==='BP' || code==='FP'){ const r = roll(lvl), n = sum(r) + ttAdds(c); rec('Your own bolt', r, 6, ttAdds(c)); c.at.CON = num(c.at.CON) - n; say(c, `${n} hits. CON ${c.at.CON}.`); }
    else if(code==='MP'){ return [{t:'note', x:'Your own Mind Pox leaves you helpless: you are beaten.'}, {t:'goto', to:'1B'}]; }
    else { return [{t:'note', x:'Your own spell destroys you.'}, {t:'end', kind:'dead'}]; }
    if(num(c.at.CON) <= 0) return [{t:'end', kind:'dead'}]; if(num(c.at.CON) <= 5) return [{t:'goto', to:'1B'}]; return after(false); }
  /* full effect */
  const t0 = num(c.g.flags.turns) + 1;
  if(code==='TT'){ if(shog){ const n = lvl * num(c.at.IQ); return [{t:'note', x:`Take That You Fiend: ${n} hits.`}, {t:'setFlag', k:'akTT', v:n}, {t:'goto', to:'33D'}]; } const n = lvl * num(c.at.IQ), h = akDamage(c, n, {noArmor:true}); say(c, `Take That You Fiend: ${n} hits.`); return akAllDown(c) ? win : after(true); }
  if(code==='BP' || code==='FP'){ const r = roll(lvl), n = sum(r) + ttAdds(c); rec(code==='BP'?'Blasting Power':'Freeze Please', r, 6, ttAdds(c)); akDamage(c, n, {noArmor:true}); say(c, `A bolt of ${code==='BP'?'fire':'ice'}: ${n} hits.`); return akAllDown(c) ? win : after(true); }
  if(code==='VB'){ c.g.akMag = c.g.akMag || {}; c.g.akMag.vb = {from:t0, turns:1}; say(c, 'Vorpal Blade doubles your bladed weapon for one combat turn.'); return after(true); }
  if(code==='WH'){ c.g.akMag = c.g.akMag || {}; c.g.akMag.wh = {from:t0, turns:1}; say(c, 'Whammy triples your weapon for one combat turn.'); return after(true); }
  if(code==='ZA'){ c.g.akMag = c.g.akMag || {}; c.g.akMag.za = true; say(c, 'Zappathingum triples your weapon for the rest of the fight.'); return after(true); }
  if(code==='ZP'){ c.g.mods.akArm = true; say(c, 'Zapparmor triples your armor for the rest of the fight.'); return after(true); }
  if(code==='DD'){ return [{t:'choose', q:'Double Double: which attribute? Doubled for one combat turn, then halved for the next.', o:['ST','IQ','LK','CON','DEX','CHR'].map(a => [a, [{t:'akDDset', a, from:t0}, ...after(true)]])}]; }
  if(code==='PP'){ say(c, 'The pentagram protects you for one turn; your foe waits. Try something else.'); const row = String(c.g.flags.akRow||''), back = (book(c).akPP||{})[row] || (book(c).S[row] ? row : ''); return back ? [{t:'goto', to:back}] : [{t:'akRet', part:2}]; }
  if(code==='SU'){ const mr = num(c.at.ST)+num(c.at.IQ)+num(c.at.LK)+num(c.at.CHR); c.g.akDemon = mr; say(c, `A demon with MR ${mr} fights in your place.`); return after(true); }
  if(code==='ME' || code==='MP' || code==='D9' || code==='HB'){ say(c, ({ME:'Your foe turns to stone.', MP:'Your foe stands helplessly confused: push it over.', D9:'Your foe swells, turns purple and explodes.', HB:'Your foe is vaporized.'})[code]); return win; }
  if(code==='WA'){ say(c, 'The wall does nothing here.'); return after(false); }
  say(c, 'Khara Khang negates it: you lose the Strength and nothing happens.'); return shog ? [{t:'goto', to:'26A'}] : [{t:'akRet', part:4}]; }
function akRec(c){ c.ak = c.ak || {fights:0, wins:0, seen:{}, beat:{}, awards:[]}; return c.ak; }
function akGen(spec, rollN){ /* 'd3' 3 dice, 'b4' best 3 of 4, 'd4*2', 'd3/2', 'd4+5', a number */
  if(typeof spec==='number') return {v:spec, r:[]};
  let m = String(spec).match(/^([db])(\d+)([*\/+])?(\d+)?$/); if(!m) return {v:num(spec), r:[]};
  const r = rollN(+m[2]); let v = m[1]==='b' ? sum([...r].sort((a,b)=>b-a).slice(0, +m[2]-1)) : sum(r);
  if(m[3]==='*') v *= +m[4]; else if(m[3]==='/') v = Math.ceil(v / +m[4]); else if(m[3]==='+') v += +m[4];
  return {v, r}; }
function akDiceCount(st){ let n = 0; const g = st.gen || {}; for(const k in g){ const m = String(g[k]).match(/^[db](\d+)/); if(m) n += +m[1]; } return Math.max(1, n) * Math.max(1, num(st.nPreview||1)); }
function akFoeMake(c, st){
  if(!st.keepOdds){ c.g.akOdds = null; c.g.flags.akBet = 0; } for(const k of ['akPoison','akWham','akSting','akStop','akTT','akVen','akCon0','akDexPen','akLastHit']) c.g.flags[k] = 0;
  const R = akRec(c), seen = num(R.seen[st.type]); let n = st.single ? 1 : (st.n || 1) + seen; if(st.cls==='monster') n = 1;
  const foes = [], dice = []; const rollN = k => { const r = roll(k); dice.push(...r); return r; };
  for(let i=0;i<n;i++){
    if(st.mr){ let mr = st.mr; if(st.cls==='monster' && R.beat[st.type]) mr *= 2; foes.push(Object.assign(makeFoe(c, mr), {ar:st.skin||0, name:st.name})); continue; }
    const at = {};
    if(st.fixed){ Object.assign(at, st.fixed); } else for(const k of (book(c).akAttrs || ['ST','IQ','LK','CON','DEX','CHR'])){ const sp = (st.gen||{})[k] != null ? st.gen[k] : 'd3'; at[k] = akGen(sp, rollN).v; }
    if(st.kin && !st.fixed){ const KM = (c.ed==='d' ? {Dwarf:[2,2,1,1,1,0.75,1,1], Elf:[1,0.67,1.33,1,1.5,1,1.5,1.5], Hobb:[0.5,2,1.5,1,1,1.5,1,1]} : {Dwarf:[2,2,1,1,1,0.67,1,1], Elf:[1,0.67,1,1,1.5,1.5,2,2], Hobb:[0.5,2,1.5,1,1,1.5,1,1]})[st.kin];
      if(KM){ const idx = {ST:0, CON:1, DEX:2, IQ:4, LK:5, CHR:7}; for(const k in idx) at[k] = Math.max(1, Math.round(at[k] * KM[idx[k]])); } }
    if(st.plus && !st.fixed) for(const k in at) at[k] += st.plus;
    if(st.min) for(const k in st.min) at[k] = Math.max(at[k], st.min[k]);
    if(st.sexDie && !st.fixed){ const sx = d6(); dice.push(sx); if(sx % 2 === 0){ for(const k in at) at[k] += 1; at.sex = 'female'; } else at.sex = 'male'; }
    const pa = st.fixed && st.adds!=null ? st.adds + (st.warLvl ? 0 : 0) : st.fixedAdds!=null ? (at.sex==='female' && st.femaleAdds!=null ? st.femaleAdds : st.fixedAdds) : ttAdds({ed:c.ed, at, sys:'tt'});
    foes.push({name:st.fixedName || st.name, at, mr:at.CON, mr0:at.CON, fd:(st.dice||1) + num(st.warLvl), fa:pa + num(st.wadds), pa, ar:st.ar||0}); }
  R.seen[st.type] = seen + 1; R.fights = num(R.fights);
  c.g.akf = {type:st.type, cls:st.cls||'char', lvl:st.lvl||0, n, foes, base:st.base, down:(st.cls==='monster' && R.beat[st.type]) ? 'tenth' : st.down!=null?st.down:(st.cls==='monster'?'tenth':5), name:st.name, plural:st.plural||st.name+'s', enchanted:!!st.enchanted, silverOK:!!st.silverOK};
  c.g.flags.nf = n; c.g.flags.turns = 0; c.g.flags.hitYou = 0; c.g.akHits = false;
  if(dice.length) rec(`Creating ${n>1?st.plural||st.name+'s':st.name}`, dice, 6, 0);
  say(c, n>1 ? `You must fight ${n} ${st.plural||st.name+'s'}.` : `You fight ${/^[AEIOU]/.test(st.name)?'an':'a'} ${st.name}.`);
  foes.forEach((x,i) => { if(x.at) say(c, `${n>1?`${st.name} ${i+1}: `:''}ST ${x.at.ST}, IQ ${x.at.IQ}, LK ${x.at.LK}, CON ${x.at.CON}, DEX ${x.at.DEX}, CHR ${x.at.CHR}${x.at.WIZ!=null?`, WIZ ${x.at.WIZ}`:''}${x.at.SPD!=null?`, SPD ${x.at.SPD}`:''}${x.at.sex?` (${x.at.sex})`:''}; ${x.fd} dice + ${x.fa}${x.ar?`, armor ${x.ar}`:''}.`); else say(c, `${st.name}: MR ${x.mr}${x.ar?`, its hide takes ${x.ar} a round`:''}.`); });
  if(st.fixedName) say(c, `${st.fixedName}, from the Appendix.`);
  if(st.mr && st.cls==='monster' && R.beat[st.type]) say(c, 'You have beaten this kind of monster before, so the city wizards have doubled it.');
}
const akDownAt = (c, x) => { const d = c.g.akf ? c.g.akf.down : 5; return d==='tenth' ? Math.floor(num(x.mr0)/10) : num(d); };
const akAllDown = c => !c.g.akf || c.g.akf.foes.every(x => num(x.mr) <= akDownAt(c, x));
const akFront = c => c.g.akf ? c.g.akf.foes.find(x => num(x.mr) > akDownAt(c, x)) : null;
function akImmune(c, w){ const F = c.g.akf; if(!F || !F.enchanted) return false; w = w || c.wpn; const ok = w && (w.magic || w.ench || (F.silverOK && /silver/i.test(w.n||'')) || (w===c.wpn && (c.g.mods.zap || (c.g.akBuy && c.g.akBuy.za) || (c.g.akMag && c.g.akMag.za) || akWMul(c) > 1))); return !ok; }
function akDamage(c, n, o){ const x = akFront(c); if(!x) return 0; if(o && o.weapon && akImmune(c, o.weapon===true ? null : o.weapon)) return 0; const ar = (o && o.noArmor) ? 0 : num(x.ar); const h = Math.max(0, n - ar); x.mr = num(x.mr) - h; return h; }
function akOddsCalc(c){ const R = akRec(c), F = c.g.akf || {}, A0 = Math.max(1, num(c.g.flags.ak10)), kin = String(c.kin||''), OC = book(c).akOddsCfg || {}; let A = A0, Y = OC.y0!=null ? OC.y0 : 1;
  A += Math.max(0, num(F.n) - 1);
  const bigAnimal = F.cls==='beast' && num(F.foes && F.foes[0] && F.foes[0].mr0) > 100;
  if(F.type==='troll' || F.type==='giant' || (OC.ogre && F.type==='ogre') || bigAnimal) A *= 2;
  if(F.cls==='wizard') A += num(F.lvl);
  if(F.cls==='monster') A *= 3;
  if(/hobb|gremlin|leprechaun/i.test(kin)) A *= 2;
  if(num(R.wins) > 0) Y *= num(R.wins);
  if(F.type==='gremlin' || F.type==='hobbit' || (F.cls==='beast' && num(F.foes && F.foes[0] && F.foes[0].mr0) <= 50)) Y *= 2;
  if(/wiz/i.test(String(c.type||''))) Y += T.lvl(c);
  if(/troll|giant/i.test(kin)) Y *= 2;
  else if(kin && !/human|elf|dwarf|hobb|fair|leprechaun/i.test(kin)) Y *= 3;
  const g = (a,b) => b ? g(b, a % b) : a, k = g(A, Y); c.g.akOdds = {A:A/k, Y:Y/k};
  say(c, `The odds: ${A/k} to ${Y/k}${A/k > Y/k ? ' against you' : A/k < Y/k ? ' in your favor' : ''}.`); }
function akMR(c){ const F = c.g.akf; return F ? F.foes.reduce((a,x)=>a+num(x.mr0),0) : 0; }
/* the Spell Resolution Matrix result for a paragraph and spell code */
function akMatrix(c, row, code){ const M = book(c).MATRIX || {}, cols = book(c).MATRIX_COLS || []; const r = M[row]; if(!r) return '?'; const i = cols.indexOf(code); return i < 0 ? '?' : r[i]; }

/* City of Terrors games of chance: cards are dealt from a shuffled deck when you press Deal */
const SUITS = ['♠','♥','♦','♣'], RANKS = ['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
function newDeck(){ const d = []; for(let s=0;s<4;s++) for(let r=0;r<13;r++) d.push({r, s}); for(let i=d.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); const t = d[i]; d[i] = d[j]; d[j] = t; } return d; }
const cardTxt = h => h.map(x => RANKS[x.r] + SUITS[x.s]).join(' ');
function pokerRank(h){ const rs = h.map(x=>x.r).sort((a,b)=>b-a), cnt = {}; rs.forEach(r => cnt[r] = (cnt[r]||0)+1);
  const groups = Object.entries(cnt).map(([r,n]) => [n, +r]).sort((a,b)=> b[0]-a[0] || b[1]-a[1]);
  const flush = h.every(x => x.s===h[0].s), uniq = groups.length===5;
  let hi = rs[0], straight = uniq && rs[0]-rs[4]===4; if(uniq && rs[0]===12 && rs[1]===3){ straight = true; hi = 3; }
  const k = straight && flush ? 8 : groups[0][0]===4 ? 7 : groups[0][0]===3 && groups[1][0]===2 ? 6 : flush ? 5 : straight ? 4 : groups[0][0]===3 ? 3 : groups[0][0]===2 && groups[1][0]===2 ? 2 : groups[0][0]===2 ? 1 : 0;
  const tie = straight ? [hi] : groups.map(g => g[1]);
  return {k, v:[k, ...tie], name:['high card','a pair','two pair','three of a kind','a straight','a flush','a full house','four of a kind','a straight flush'][k]}; }
const cmpV = (a, b) => { for(let i=0;i<Math.max(a.length,b.length);i++){ const d = num(a[i]) - num(b[i]); if(d) return d; } return 0; };
const betOf = (c, arg) => { let v = arg; if(v==null || v===''){ const el = typeof document!=='undefined' && document.getElementById('gbet'); v = el ? el.value : 10; } return Math.max(1, Math.min(num(c.gold), Math.round(num(v)))); };
function gambleEnd(c){ const st = c.g.q[0]; c.g.cust = null; c.g.q.shift(); c.g.q.unshift(...(st.then||[])); run(c); }
/* the Random Rainbow Maze's own treasure generator (last page); ed 'd' is the Deluxe version's table */
/* the Rainbow Maze's Random Treasure Generator, one tap per roll: st.need holds the rolls still to make for the current find */
const RM_ITEMS = ['Ring','Armband','Weapon','Mask','Goblet',null], RM_JEWELS = ['turquoise','opal','jade','garnet','onyx','glowstone'], RM_AT = ['ST','CON','IQ','LK','DEX','CHR'];
function rmNeedLabel(st){ const n = st.need && st.need[0]; if(!n) return [st.n>1 ? `Roll on the maze's Random Treasure Generator (${(st.n||1) - num(st.left==null ? st.n||1 : st.left) + 1} of ${st.n})` : 'Roll on the maze\'s Random Treasure Generator', 2];
  return [{item:'Roll a die on the item table', jewel:'Roll a die on the jewels table', val:'Roll a die on the value table', magA:'Roll a die: which attribute it adds to', magN: n.daro ? 'Roll two dice (doubles add and roll over): how much it adds' : 'Roll a die: how much it adds', gold:`Roll ${n.d} dice for its value in gold`, money:`Roll ${n.d} ${n.d>1?'dice':'die'} for the ${n.u==='sp'?'silver':n.u==='cp'?'copper':'gold'}`}[n.k] || 'Roll', n.k==='magN' && n.daro ? 2 : n.k==='gold' || n.k==='money' ? Math.min(n.d, 10) : 1]; }
function rmTrStep(c, st){
  const ed = st.ed, mul = st.mul || 1, A = st.acc = st.acc || {};
  const wearItem = () => { const m = A.m; const name = A.name; addItem(c, {name: m ? `${name} (+${m.n} ${m.k} while worn)` : name, value: num(A.gp), use: m ? 'wear' : '', wear: m ? {[m.k]: m.n} : undefined, note: m ? `Wear or use it for +${m.n} ${m.k}.` : ''}); st.acc = {}; };
  if(!st.need || !st.need.length){
    const a = d6(), b = d6(), r = a + b; rec('Random Treasure Generator', [a, b], 6, 0); st.left = num(st.left==null ? (st.n||1) : st.left) - 1; st.need = []; st.acc = {};
    if(r===2){ st.need = [{k:'item'}, {k:'jewel'}, {k:'val'}]; A.kind = 'jeweled'; say(c, 'A jeweled item.'); }
    else if(r===3) st.need = [{k:'money', d:1, x:100, u:'gp'}];
    else if(r===4) st.need = [{k:'money', d:1, x:10, u:'gp'}];
    else if(r===5) st.need = [{k:'money', d:1, x:1, u:'gp'}];
    else if(r===6){ addItem(c, {name:'Vial of healing potion', value:0, use:'healD', note:'Drink it to heal 1 die of CON.'}); }
    else if(r===7){ addItem(c, {name:'Mystery-meat sandwich', value:0, use:'sandwich', note:'Eat it if you dare: a L1 saving roll on Luck.'}); }
    else if(r===8){ addItem(c, {name:'Vial of weapon poison', value:0, use:'wpoison', note:'One dose: spread it on a bladed weapon for 1 die more in your next fight.'}); }
    else if(r===9) st.need = [{k:'money', d:10, x:1, u:'sp'}];
    else if(r===10) st.need = [{k:'money', d:100, x:1, u:'sp'}];
    else if(r===11) st.need = [{k:'money', d:1, x:1, u:'gp'}, {k:'money', d:10, x:1, u:'sp'}, {k:'money', d:100, x:1, u:'cp'}];
    else { st.need = [{k:'item', magic:true}, {k:'magA'}, {k:'magN', daro: ed==='d'}]; A.kind = 'magic'; say(c, 'A magical item.'); }
    return; }
  const n = st.need.shift();
  if(n.k==='money'){ const rr = roll(n.d), v = sum(rr) * n.x * mul; rec(`Treasure: ${n.d} ${n.d>1?'dice':'die'}`, rr.length > 12 ? [] : rr, 6, rr.length > 12 ? sum(rr) : 0); addMoney(c, v, n.u); say(c, `${v} ${n.u==='sp'?'silver':n.u==='cp'?'copper':'gold'} coins.`); return; }
  if(n.k==='item'){ const v = d6(); rec('The item table', [v], 6, 0); const it = RM_ITEMS[v-1]; A.it = it; if(n.magic){ if(!it) st.need.unshift({k:'jewel', magic:true}); else A.name = `Magical ${it.toLowerCase()}`; } say(c, it ? `The item: ${it.toLowerCase()}.` : 'The item: a loose jewel.'); return; }
  if(n.k==='jewel'){ const v = d6(); rec('The jewels table', [v], 6, 0); const j = RM_JEWELS[v-1]; A.name = n.magic ? `Magical ${j}` : (A.it ? `${A.it} set with ${j==='onyx'||j==='opal'?'an':'a'} ${j}` : `A ${j}`); say(c, `The jewel: ${j}.`); return; }
  if(n.k==='val'){ const v = d6(); rec('The value table', [v], 6, 0); if(v===6){ if(!A.m){ st.need.unshift({k:'magA', thenVal:true}, {k:'magN', daro: ed==='d', thenVal:true}); say(c, 'A 6: it is magical as well. Roll for its magic, then roll the value again.'); } else { st.need.unshift({k:'val'}); say(c, 'Another 6: roll the value again.'); } return; } const dn = ed==='d' ? [1,3,5,10,20][v-1] : [1,3,10,100,1000][v-1]; st.need.unshift({k:'gold', d:dn}); return; }
  if(n.k==='gold'){ const rr = roll(n.d), g = sum(rr) * mul; rec(`Its value: ${n.d} ${n.d>1?'dice':'die'}`, rr.length > 12 ? [] : rr, 6, rr.length > 12 ? sum(rr) : 0); A.gp = g; say(c, `It is worth ${g} gp.`); if(!st.need.length) wearItem(); return; }
  if(n.k==='magA'){ const v = d6(); rec('Which attribute', [v], 6, 0); A.m = {k: RM_AT[v-1], n:0}; say(c, `It adds to ${RM_AT[v-1]}.`); return; }
  if(n.k==='magN'){ const rr = n.daro ? daro() : [d6()]; rec('How much it adds', rr, 6, 0); A.m.n = sum(rr); say(c, `+${A.m.n} ${A.m.k}.`); if(n.thenVal){ st.need.unshift({k:'val'}); return; } if(!st.need.length) wearItem(); return; }
}
/* Deluxe T&T, section 13.2: the Peters-McAllister chart 2.0, in its printed order (ST, CON, DEX, LK, IQ, WIZ, CHR; SPD is x1 for all) */
const PMCHART = [['Human',[1,1,1,1,1,1,1]],['Elf',[1,.67,1.33,1,1.5,1.5,1.5]],['Dwarf (common)',[2,2,1,1,1,1,.75]],['Dwarf (Gristlegrim)',[2,2,1,.75,1,1,1]],['Fairy',[.25,.25,1.75,1.5,1,2,1.5]],['Hobb',[.5,2,1.5,1.5,1,1,1]],['Leprechaun',[.33,.67,1.5,1.5,1.25,1.5,1]],
 ['Centaur',[3,3,1,1,1,.5,2]],['Dakk',[2,2,1,.8,1.1,1.1,.75]],['Gnome',[.33,.5,1.5,1.5,2,1,.67]],['Goblin',[.75,.75,1.5,1,1,1,.5]],['Gremlin',[.5,.5,1,1.5,1.5,1.5,.5]],['Halfblood (half-elf or dwelf)',[1.25,1.25,1,.75,.9,1,1.25]],['Hobgoblin',[1,1.5,1,.5,.75,1,.75]],['Kobold',[.5,.5,1.5,1,2,1,.75]],['Selkie',[1,1,1,1,1,1,1]],['Pixie',[.25,.33,1.25,1,1,1,1.5]],['Redcap',[.5,.67,1.5,1.5,1.25,1.25,.75]],['Living skeleton',[1,1,1,.75,1,1.25,1]],['Uruk',[1.1,1.1,1,.67,.75,1,1.1]],['Vampire',[2.5,1,1,1.5,1.5,2,2]],['Varta',[1,.75,1.33,1,1.5,1.5,1.25]],['Werewolf',[2,3,1,.67,.75,1,1]],
 ['Harpy',[1.5,1.5,1,.5,.67,.75,.5]],['Ogre (Hrogr)',[3,4,1,.75,.5,1,1.5]],['Keeraptora',[1.5,.75,1,1,1,2,1.5]],['Lizard person',[1.75,1.75,1,.75,.75,.75,1.25]],['Merfolk',[1.5,1,1.5,1,.75,1,1.25]],['Minotaur',[2.5,2.5,.75,1,.67,1,2]],['Policani',[.8,.8,1.25,1,.9,.8,1.25]],['Ratling',[.5,1,1,.75,1,1,.5]],['Troll (forest)',[2.5,2.5,1,.75,.75,2,4]],['Troll (jungle)',[2.75,3,1,.5,.75,2,4]],
 ['Flesh demon',[4.5,4.5,1.5,.5,1,3,5]],['Kauter (fire demon)',[10,7,2,.5,1,4,5]],['Great dragon',[25,50,3,.5,5,2.5,5]],['Common dragon',[12,24,2,.5,3.5,2,4]],['Young dragon',[5,5,1,.5,2,1.5,1.5]],['Ghargh (gargoyle)',[1.75,1,1,.75,.75,1,1.33]],['Ghoul',[3,3,1,.5,.25,.5,.5]],['Giant',[5,5,.75,.5,.5,1,2.5]],['Man-ape',[5,5,.5,.5,.75,.5,2]],['Naga',[1.5,1,1,1.5,2,1.5,2]],['Lamia',[2.5,2,1,.5,1,1.5,2]],['Rhynon',[2.25,2.25,.75,.75,1,1.25,.75]],['Troll (mountain)',[6,6,1,.5,.5,.5,6]],['Troll (young)',[3,3,1,.75,1,.5,3]]];
const PMK = ['ST','CON','DEX','LK','IQ','WIZ','CHR'];
const CUSTOM = {
  /* Elven Lords: the creature in the City of Peace (93A) reshapes you instead of wounding you */
  el93(c, act){ const st = c.g.q[0]; const cu = c.g.cust = c.g.cust || {fn:'el93', con:45, misses:0, turn:0, half: !!c.g.flags.el93half, free: !!c.g.flags.el93free};
    const done = to => { c.g.cust = null; c.g.flags.el93half = false; c.g.flags.el93free = false; c.g.q.shift(); c.g.q.unshift({t:'goto', to}); run(c); };
    if(act!=='go') return;
    if(cu.lk){ const L = cu.lk; cu.lk = 0; if(!savingRoll(c, L, 'LK')){ cu.misses++; cu.iq = cu.misses; say(c, `${cu.misses} Luck roll${cu.misses>1?'s':''} missed: now a L${cu.misses} saving roll on IQ.`); } return; }
    if(cu.iq){ const L = cu.iq; cu.iq = 0; if(!savingRoll(c, L, 'IQ')){ say(c, 'Your mind snaps.'); return done('9'); } say(c, 'Your mind holds.'); return; }
    if(cu.mr==null){ cu.mr = Math.max(1, 115 + num(c.g.flags.mrAdj)); if(cu.mr !== 115) say(c, `The fortune stones: its rating is ${cu.mr} this time.`); }
    const MD = T.monDice(c, cu.mr, cu.mr), MA = T.monAdds(c, cu.mr, 1);
    cu.turn++;
    if(cu.free){ cu.free = false; const y = youRoll(c, {turn:1}); rec('Your attack from ambush', y.r, 6, y.adds); cu.con -= y.t; say(c, `You attack from ambush for ${y.t}. Its CON ${Math.max(0,cu.con)}.`); if(cu.con <= 0) return done('108'); return; }
    const y = youRoll(c, {turn:cu.turn}); let yt = y.t; if(cu.half && cu.turn===1){ yt = Math.floor(yt/2); }
    const r = roll(MD), mt = sum(r) + MA, extra = Math.ceil(yt/10); rec('Combat round', y.r, 6, y.adds, '', {name:'The creature', dice:r, adds:MA, tot:mt, you:yt});
    if(yt > mt){ const n = yt - mt + extra; cu.con -= n; say(c, `Round ${cu.turn}: you ${yt} vs its ${mt}${cu.half&&cu.turn===1?' (your total halved by surprise)':''}. You deal ${n}, with the extra 10%. Its CON ${Math.max(0,cu.con)}.`); }
    else { cu.con -= extra; const L = Math.max(1, Math.ceil((mt - yt)/10)); say(c, `Round ${cu.turn}: you ${yt} vs its ${mt}. You still deal ${extra} (10% of your roll); its CON ${Math.max(0,cu.con)}.${cu.con > 0 ? ` It reshapes you: a L${L} saving roll on Luck.` : ''}`);
      if(cu.con > 0) cu.lk = L; }
    if(cu.con <= 0) return done('108'); },
  /* Elven Lords 224: the windlass (CON 100) against the clock, with orcs coming down the stairs */
  elWindlass(c, act){ const st = c.g.q[0]; const cu = c.g.cust;
    const done = to => { c.g.cust = null; c.g.q.shift(); c.g.q.unshift({t:'goto', to}); run(c); };
    if(!cu || act!=='go') return; cu.turn++;
    if(cu.turn > 1) cu.orcs.push(10);
    const y = youRoll(c, {turn:cu.turn}); rec('Your combat roll', y.r, 6, y.adds);
    const el = typeof document!=='undefined' && document.getElementById('elw-pct'), pct = Math.max(0, Math.min(100, el && el.value!=='' ? num(el.value) : 50)), toW = Math.round(y.t * pct / 100), toO = y.t - toW;
    let ot = 0, od = []; for(const mr of cu.orcs.filter(x => x > 0)){ const d = T.monDice(c, mr, mr), a = T.monAdds(c, mr, 1), r = roll(d); od = od.concat(r); ot += sum(r) + a; }
    cu.w = Math.max(0, cu.w - toW); let line = `Round ${cu.turn}: ${toW} into the windlass (${cu.w} left), ${toO} against the orcs' ${ot}. `;
    if(toO > ot){ let n = toO - ot; for(let i=0;i<cu.orcs.length && n>0;i++){ if(cu.orcs[i] <= 0) continue; const k = Math.min(cu.orcs[i], n); cu.orcs[i] -= k; n -= k; } line += `You cut down orcs; ${cu.orcs.filter(x=>x>0).length} left.`; }
    else if(ot > toO){ const h = hurt(c, ot - toO); line += `They hit you for ${h} after armor. CON ${c.at.CON}.`; }
    say(c, line); if(checkDeath(c)) return;
    if(cu.w <= 0 && cu.orcs.every(x => x <= 0)) return done('203');
    if(cu.turn >= cu.max && cu.w > 0){ say(c, 'Time has run out.'); return done('178'); } },
  /* Elven Lords 32/94: the fortune stones */
  elStones(c, act, arg){ const st = c.g.q[0]; const cu = c.g.cust = c.g.cust || {fn:'elStones', r:null, used:false};
    const judge = r => { const a = r.slice().sort(), t = a[0]===a[2], p = !t && (a[0]===a[1] || a[1]===a[2]); return t ? '4' : p ? '44' : a.every(v => v<=3) ? '64' : a.every(v => v>=4) ? '74' : '83'; };
    if(act==='go' && !cu.r){ cu.r = roll(3); rec('The fortune stones', cu.r, 6, 0); say(c, `The stones fall: ${cu.r.join(', ')}.`); if(!st.reroll) return CUSTOM.elStones(c, 'read'); return; }
    if(act==='re' && cu.r && !cu.used){ const i = +arg; cu.r[i] = d6(); cu.used = true; rec('You reroll one stone', [cu.r[i]], 6, 0); say(c, `You reroll one: ${cu.r.join(', ')}.`); return; }
    if(act==='read' && cu.r){ const to = judge(cu.r); c.g.cust = null; c.g.q.shift(); c.g.q.unshift({t:'goto', to}); run(c); } },
  aoKindred(c, act){ const st = c.g.q[0]; const cu = c.g.cust = c.g.cust || {fn:'aoKindred', pos:0, left: Math.max(1, String(c.name||'').replace(/[^A-Za-z]/g,'').length)};
    if(act==='go' && cu.left > 0){ const r = d6(); cu.pos = (cu.pos + r - 1) % PMCHART.length + 1; cu.left--; rec('Count down the kindred table', [r], 6, 0); say(c, `You roll ${r}: ${PMCHART[cu.pos-1][0]}.${cu.left ? ` ${cu.left} letter${cu.left>1?'s':''} left.` : ''}`); if(cu.left > 0) return; }
    if(act==='stop' || (act==='go' && cu.left===0)){ if(!cu.pos) return; const [nm, m] = PMCHART[cu.pos-1]; const same = String(c.kin||'Human').toLowerCase().startsWith(nm.split(' ')[0].toLowerCase());
      PMK.forEach((k,i) => { if(c.at[k]==null) return; const b = num(c.at[k]), v = m[i] > 1 ? Math.floor(b*m[i]) : Math.ceil(b*m[i]); c.at[k] = v; if(c.max && c.max[k]!=null) c.max[k] = m[i] > 1 ? Math.floor(num(c.max[k])*m[i]) : Math.ceil(num(c.max[k])*m[i]); });
      say(c, `You become ${/^[aeiou]/i.test(nm)?'an':'a'} ${nm}${same?' (a super example of your own kind)':''}: ${PMK.filter(k=>c.at[k]!=null).map(k=>`${k} ${c.at[k]}`).join(', ')}.`); c.kin = nm; c.g.cust = null; c.g.q.shift(); c.g.q.unshift(...(st.then||[])); return run(c); } },
  elWrestle(c, act){ const st = c.g.q[0]; const cu = c.g.cust; if(!cu || act!=='go') return; cu.turn++;
    const yd = T.monDice(c, cu.you, num(c.at.ST)), ya = T.monAdds(c, cu.you, cu.turn), hd = T.monDice(c, cu.him, 20), ha = T.monAdds(c, cu.him, cu.turn), yr = roll(yd), hr = roll(hd), yt = sum(yr) + ya, ht = sum(hr) + ha;
    rec('Wrestling (your ST as a monster rating)', yr, 6, ya, '', {name:'The spy', dice:hr, adds:ha, tot:ht, you:yt});
    if(yt > ht) cu.him -= yt - ht; else if(ht > yt) cu.you -= ht - yt;
    say(c, `Round ${cu.turn}: you ${yt} vs the spy ${ht}. You ${Math.max(0,cu.you)}, the spy ${Math.max(0,cu.him)}.`);
    if(cu.him <= 0 || cu.you <= 0){ const to = cu.him <= 0 ? '121' : '20'; c.g.cust = null; c.g.q.shift(); c.g.q.unshift({t:'goto', to}); run(c); } },
  aoCubes(c, act){ const st = c.g.q[0]; const done = to => { c.g.cust = null; c.g.q.shift(); c.g.q.unshift({t:'goto', to}); run(c); };
    if(act==='leave') return done(st.leave);
    if(act!=='go') return; const a = roll(2), b = roll(2), y = sum(a), d = sum(b) + 3; rec('Your throw of the cubes of fate', a, 6, 0, '', {name:'Glaummeringg', dice:b, adds:3, tot:d, you:y});
    if(y === d){ say(c, `You throw ${y}, the dragon ${d}: a tie, so you throw again.`); return; }
    if(y > d){ say(c, `You throw ${y}, the dragon ${d}: you win!`); return done(st.win); }
    say(c, `You throw ${y}, the dragon ${d} (its dice favor it): you lose, and the dragon claims all your wealth.`); const lost = num(c.gold); c.gold = 0; c.silver = 0; c.copper = 0; c.g.items = c.g.items.filter(it => it.weapon || it.gadget || !(num(it.value) > 0)); if(lost) say(c, `You lose ${lost} gp and all your valuables.`); return done(st.lose); },
  aoDarts(c, act){ const st = c.g.q[0]; const cu = c.g.cust = c.g.cust || {fn:'aoDarts', streak:0, won:0, lost:0};
    const out = () => { c.g.cust = null; c.g.q.shift(); c.g.q.unshift({t:'goto', to:'280'}); run(c); };
    if(act==='quit') return out(); if(act!=='go') return; if(num(c.gold) < 100){ say(c, 'You have not 100 gp to stake.'); return; }
    const a = daro(), b = daro(), y = sum(a) + num(c.at.DEX), g = sum(b) + 17; rec('Your darts (2 dice + DEX)', a, 6, num(c.at.DEX), '', {name:'Grim', dice:b, adds:17, tot:g, you:y});
    if(y > g){ c.gold = num(c.gold) + 100; cu.streak++; cu.won++; say(c, `You score ${y}, Grim ${g}: you win 100 gp.`); if(cu.streak >= 3){ say(c, 'Grim won\'t put up with losing more than 3 games in a row: he pays with an ill grace and calls it a night.'); return out(); } }
    else if(g > y){ c.gold = num(c.gold) - 100; cu.streak = 0; cu.lost++; say(c, `You score ${y}, Grim ${g}: you lose 100 gp.`); }
    else say(c, `You both score ${y}: no one wins that game.`); },
  aoBuyWpn(c, act){ const st = c.g.q[0]; const val = id => { const el = typeof document!=='undefined' && document.getElementById(id); return el ? el.value : ''; };
    const next = () => { c.g.cust = null; c.g.q.shift(); c.g.q.unshift({t:'goto', to:'349'}); run(c); };
    if(act==='skip') return next(); if(act!=='buy') return;
    const name = String(val('aob-n') || 'Weapon').slice(0, 40), d = Math.max(0, num(val('aob-d'))), a = num(val('aob-a')), price = Math.max(0, num(val('aob-p'))), cost = price * (st.mult||1);
    if(num(c.gold) < cost){ say(c, `That costs ${cost} gp; you have ${num(c.gold)}.`); return; }
    c.gold = num(c.gold) - cost; let w;
    if(st.bounce){ const pa = ttAdds(c); w = {n:`${name} (Hela's)`, d:Math.max(1, pa), a:0, magic:true}; addItem(c, {name:`${name}: it bounces any spell cast at you back at the caster`, value:0}); }
    else w = {n:`${name} (Hela's)`, d:d*(st.dice||1), a:a*(st.dice||1), magic:true};
    c.g.items.push({id:Math.random().toString(36).slice(2,8), name:`${w.n} (${w.d} dice${w.a?' '+sg(w.a):''})`, value:0, uses:1, weapon:w});
    say(c, `You buy ${w.n} for ${cost} gp: ${w.d} dice${w.a?' + '+w.a:''}. It is in your pack.`); next(); },
  dN(c, act){ const st = c.g.q[0]; if(act!=='go') return; const v = 1 + Math.floor(Math.random() * (st.sides||10)); c.g.flags[st.k] = v; rec(st.label || `A d${st.sides}`, [v], st.sides||10, 0); say(c, `${st.label || 'The poly-die'}: ${v}.`); c.g.cust = null; c.g.q.shift(); c.g.q.unshift(...(st.then||[])); run(c); },
  akBuy(c, act, arg){ const st = c.g.q[0]; const cu = c.g.cust = c.g.cust || {fn:'akBuy', b:{}}; const P = {vb:50, dd:100, wh:100};
    const val = id => { const el = typeof document!=='undefined' && document.getElementById(id); return el ? num(el.value) : 0; };
    if(act==='done'){ c.g.akBuy = cu.b; c.g.cust = null; c.g.q.shift(); c.g.q.unshift(...(st.then||[])); return run(c); }
    if(act==='pb' || act==='za' || act==='zp'){ const PB = book(c).akPB || {}, cost = act==='pb' && PB.cost ? PB.cost : 1000; if(cu.b[act] && !(act==='pb' && PB.multi)) return; if(num(c.gold) < cost){ say(c, `You cannot afford ${cost} gp.`); return; } c.gold = num(c.gold) - cost; cu.b[act] = act==='pb' ? {left:true, n:num(cu.b.pb && cu.b.pb.n) + 1} : true; say(c, `${({pb:'Poor Baby',za:'Zappathingum',zp:'Zapparmor'})[act]} bought for ${cost} gp.`); return; }
    if(P[act]){ const turns = Math.max(1, Math.min(act==='dd'?6:20, num(arg && arg.turns) || val('akb-'+act+'-n') || 1)), from = Math.max(1, num(arg && arg.from) || val('akb-'+act+'-f') || 1), cost = P[act] * turns; if(num(c.gold) < cost){ say(c, `You cannot afford ${cost} gp.`); return; }
      c.gold = num(c.gold) - cost; cu.b[act] = {from, turns}; if(act==='dd'){ const el = typeof document!=='undefined' && document.getElementById('akb-dd-a'); cu.b.dd.a = (arg && arg.a) || (el ? el.value : 'ST'); }
      say(c, `${({vb:'Vorpal Blade',dd:'Double Double',wh:'Whammy'})[act]} bought for turns ${from} to ${from+turns-1}: ${cost} gp.`); } },
  akMagic(c, act, arg){ const st = c.g.q[0]; const cu = c.g.cust = c.g.cust || {fn:'akMagic'};
    if(act==='code'){ cu.code = arg; return; }
    if(act==='back'){ cu.code = null; return; }
    if(act==='none'){ c.g.cust = null; c.g.q.shift(); c.g.q.unshift({t:'akRet', part:3}); return run(c); }
    if(act!=='cast' || !cu.code) return;
    const el = id => { const e = typeof document!=='undefined' && document.getElementById(id); return e ? num(e.value) : 0; };
    const lvl = Math.max(1, el('akm-l') || num(cu.lvl) || 1), cost = Math.max(0, el('akm-c') || num(cu.cost)), A = spellStat(c);
    if(num(c.at[A]) <= cost){ say(c, `You do not have the ${A} to cast it.`); return; }
    c.at[A] = num(c.at[A]) - cost; c.g.trip.push({a:A, d:-cost});
    const code = cu.code, NM = book(c).SPELLCODES || {}; let res = akMatrix(c, st.row || c.g.flags.akRow, code);
    say(c, `You cast ${NM[code]||code} at level ${lvl} (${cost} ${A}).`);
    const m = String(res).match(/^1-(\d)$/); if(m){ const r = d6(); rec('Khara Khang\'s die', [r], 6, 0, r <= +m[1] ? 'It works' : 'Negated'); res = r <= +m[1] ? '!' : '?'; }
    c.g.cust = null; c.g.q.shift(); c.g.q.unshift(...akSpell(c, code, lvl, res)); run(c); },
  cotSlot(c, act, arg){ const cu = c.g.cust = c.g.cust || {fn:'cotSlot'};
    if(act==='stop') return gambleEnd(c);
    if(act==='pull'){ if(num(c.gold) < 1){ say(c, 'You have no money to bet.'); return; } const bet = betOf(c, arg), r = [d6(), d6(), d6()], q = [...r].sort((a,b)=>a-b);
      const straight = q[1]===q[0]+1 && q[2]===q[1]+1, triple = q[0]===q[2], pair = !triple && (q[0]===q[1] || q[1]===q[2]);
      const win = triple ? bet*3 : pair ? bet : straight ? Math.floor(bet/2) : -bet; rec('One-armed bandit', r, 6, 0, triple?'Triple':pair?'Pair':straight?'Straight':'Nothing');
      c.gold = num(c.gold) + win; c.g.flags.gamb = num(c.g.flags.gamb) + win;
      say(c, `${r.join(' ')}: ${triple ? 'a triple! Four times your bet' : pair ? 'a pair: double your bet' : straight ? 'a straight: half again your bet' : 'nothing'}. ${win>=0?'+':''}${win} gp. You have ${c.gold} gp.`); } },
  cotPoker(c, act, arg){ const cu = c.g.cust = c.g.cust || {fn:'cotPoker', n:0};
    if(act==='stop') return gambleEnd(c);
    if(act==='players'){ cu.n = Math.max(1, Math.min(6, num(arg))); cu.hands = null; return; }
    if(act==='deal'){ const d = newDeck(); cu.hands = []; for(let i=0;i<=cu.n;i++) cu.hands.push(d.splice(0,5)); cu.shown = false; say(c, `Your hand: ${cardTxt(cu.hands[0])}.`); return; }
    if(act==='bet' && cu.hands && !cu.shown){ if(num(c.gold) < 1){ say(c, 'You have nothing left to bet.'); return; } const bet = betOf(c, arg), R0 = cu.hands.map(pokerRank);
      let best = 0; for(let i=1;i<R0.length;i++) if(cmpV(R0[i].v, R0[best].v) > 0) best = i; const tie = best===0 && R0.slice(1).some(x => cmpV(x.v, R0[0].v)===0);
      const win = best===0 && !tie ? bet * cu.n : tie ? 0 : -bet; cu.shown = true; cu.res = R0;
      c.gold = num(c.gold) + win; c.g.flags.gamb = num(c.g.flags.gamb) + win;
      cu.hands.slice(1).forEach((h,i) => say(c, `Player ${i+1}: ${cardTxt(h)} (${R0[i+1].name}).`));
      say(c, `You bet ${bet}; everyone matches. You have ${R0[0].name}. ${win>0?`You win the pot: +${win} gp.`:tie?'A tie: you take your stake back.':`Player ${best} wins with ${R0[best].name}: −${bet} gp.`} You have ${c.gold} gp.`); } },
  cotWrestle(c, act){ const st = c.g.q[0]; const cu = c.g.cust = c.g.cust || {fn:'cotWrestle', you: Math.floor(num(c.at.CON)/2), him: st.him||20, n:0};
    if(act!=='go') return; const nd = st.dice||2, yr = roll(nd), hr = roll(nd), ya = ttAdds(c), yt = sum(yr) + ya, ht = sum(hr) + (st.adds||31); cu.n++;
    if(st.spite){ const ys = yr.filter(v=>v===6).length, hs = hr.filter(v=>v===6).length; if(ys){ cu.him -= ys; say(c, `Spite: your ${ys} six${ys>1?'es':''} cost him ${ys}.`); } if(hs){ cu.you -= hs; say(c, `Spite: his ${hs} six${hs>1?'es':''} cost you ${hs}.`); } }
    rec('Arm-wrestling', yr, 6, ya, '', {name:st.name||'d\'Icsta', dice:hr, adds:st.adds||31, tot:ht, you:yt});
    if(yt > ht) cu.him -= yt - ht; else if(ht > yt) cu.you -= ht - yt;
    say(c, `Round ${cu.n}: you ${yt} vs ${st.name||'d\'Icsta'} ${ht}. Your endurance ${Math.max(0,cu.you)}, his ${Math.max(0,cu.him)}.`);
    if(cu.him <= 0 || cu.you <= 0){ const won = cu.him <= 0; c.g.cust = null; c.g.q.shift(); say(c, won ? 'You slam his arm down.' : 'He slams your arm down.'); c.g.q.unshift(...(won ? st.win : st.lose)); run(c); } },
  treasureRoom(c, act){
    const cu = c.g.cust = c.g.cust || {fn:'treasureRoom', got:0};
    if(act==='pick'){ c.gold = num(c.gold)+10; cu.got += 10; const r = d6(); rec('Wandering monster check',[r],6,0);
      say(c, `You pick up 10 gp (${cu.got} so far). Monster check: ${r}.`);
      if(r===6){ say(c,'A wandering monster appears and the rest of the gold vanishes!'); c.g.cust=null; c.g.q.shift(); c.g.q.unshift({t:'wmfight'}); run(c); } }
    if(act==='stop'){ c.g.cust=null; c.g.q.shift(); run(c); }
  },
  fountain(c, act){
    if(c.g.once.fountain){ say(c,'You can only drink once.'); c.g.q.shift(); return run(c); }
    if(act!=='go') return; c.g.once.fountain = 1;
    const a=d6(), b=d6(), k=d6(), at=['ST','IQ','LK','CON','DEX','CHR'][k-1], v = a<=4 ? b : -b, before = num(c.at[at]);
    c.at[at] = Math.max(1, before+v); rec('Fountain', [a,b,k], 6, 0);
    say(c, `The water changes your ${at} by ${sg(v)}: ${before} → ${c.at[at]}.`); c.g.q.shift(); run(c);
  },
  octopus(c, act){
    let cu = c.g.cust;
    if(!cu){ cu = c.g.cust = {fn:'octopus', hp:boost(c, 80), arms:2, turn:0}; say(c,'The octopus attacks with two arms, adding one more each round.'); return; }
    if(act==='fight'){
      cu.turn++; const y = youRoll(c, {turn:cu.turn}); const r = roll(cu.arms), mt = sum(r) + (cu.turn===1 ? (book(c).rules.octoAdds!=null ? book(c).rules.octoAdds : cu.arms*5) : 0);
      let line = `Round ${cu.turn} (${cu.arms} arms): you ${y.t} vs octopus ${mt}. `;
      if(y.t>mt){ const n = Math.min(y.t-mt, cu.arms*10, cu.hp); cu.hp -= n; line += `You deal ${n}.`; }
      else if(mt>y.t){ const h = hurt(c, mt-y.t); line += `You take ${h}.`; } else line+='Even.';
      line += ` Octopus ${cu.hp}, your CON ${c.at.CON}.`; rec('Octopus round', y.r, 6, y.adds, `octopus ${r.join(' ')}`); say(c, line);
      cu.arms = Math.min(8, cu.arms+1);
      if(checkDeath(c)) return;
      if(cu.hp<=0){ c.ap = num(c.ap)+80; say(c,`The octopus is dead. +80 AP (now ${c.ap}).`); c.g.cust=null; c.g.q.shift(); c.g.q.unshift({t:'money', d:'1d6', mult:10, unit:'gp', label:'Gold you find in the room'}); run(c); }
    }
    if(act==='run'){ if(savingRoll(c,1,'LK')){ c.g.cust=null; enter(c,'2A'); } else { const h=hurt(c,2,true); say(c,`You fail to get away and take ${h}.`); checkDeath(c); } }
  },
  stampede(c, act){
    const at = book(c).rules.stampedeChoice && num(c.at.DEX) > num(c.at.LK) ? 'DEX' : 'LK';
    let cu = c.g.cust; if(!cu || cu.fn!=='stampede'){ cu = c.g.cust = {fn:'stampede', n:0, miss:0}; if(book(c).rules.stampedeChoice) say(c, `You use your better attribute, ${at}, for the three saving rolls.`); }
    if(act==='go' && cu.n < 3){ cu.n++; if(!savingRoll(c,1,at)) cu.miss++; say(c, `Saving roll ${cu.n} of 3: ${cu.miss} missed so far.`); if(cu.n < 3) return; const miss = cu.miss;
      if(miss===0){ c.at.ST=num(c.at.ST)-4; c.g.trip.push({a:'ST',d:-4}); say(c,'You dodge the whole herd but are exhausted: ST -4 until you rest or leave.'); c.g.cust=null; c.g.q.shift(); return run(c); }
      if(miss===3){ c.g.cust=null; say(c,'The herd smashes you to dust.'); return finish(c,'dead'); }
      return; }
    if(act==='hits' && cu.n===3){ const x=rollExpr(cu.miss===1?'d6':'3d6'); hurt(c,x.t,true); say(c, cu.miss===1 ? `Grazed by a buffalo: ${x.t} hits.` : `Trampled: ${x.t} hits.`); c.g.cust=null; if(checkDeath(c)) return; c.g.q.shift(); run(c); }
  },
  buffalo(c, act){
    let cu = c.g.cust; if(!cu){ cu = c.g.cust = {fn:'buffalo', kills:0, turn:0}; say(c,'You face the herd one buffalo at a time. Kill at least three; you may stop after that, up to ten.'); return; }
    if(act==='fight'){
      cu.turn++; const y = youRoll(c,{turn:cu.turn}); const r = roll(2), bt = sum(r)+7;
      let line = `Buffalo ${cu.turn}: you ${y.t} vs ${bt}. `;
      if(y.t>bt){ if(y.t-bt>=5){ cu.kills++; c.ap=num(c.ap)+15; line+=`You kill it (+15 AP, ${cu.kills} killed).`; } else line+='It goes around you.'; }
      else if(bt>y.t){ const h=hurt(c,bt-y.t); line+=`It grazes you for ${h}.`; } else line+='It goes around you.';
      line += ` CON ${c.at.CON}.`; rec('Buffalo', y.r, 6, y.adds, `buffalo ${r.join(' ')} +7`); say(c,line);
      if(checkDeath(c)) return;
      if(cu.kills>=10) CUSTOM.buffalo(c,'stop');
    }
    if(act==='stop'){ if(cu.kills<3) return; const k = cu.kills; c.g.cust=null; c.g.q.shift(); if(k) c.g.q.unshift({t:'choose', q:`Take the hides of the ${k} buffalo you killed? (5 gp each, weight 10 each)`, o:[['Take all '+k, [{t:'item', name:`Buffalo hides x${k}`, value:5*k, w:10*k}]], ['Take one', [{t:'item', name:'Buffalo hide', value:5, w:10}]], ['Leave them', []]]}); run(c); }
  },
  smoke(c, act){
    if(act!=='go') return; const n = d6(); rec('Turns in the smoke', [n], 6, 0); say(c, `It takes ${n} turns to find the way out. A monster met in the smoke is fought at half strength.`);
    c.g.q.shift(); const w = []; for(let i=0;i<n;i++) w.push({t:'wm', half:true}); c.g.q.unshift(...w); run(c);
  },
  flip(c, act, arg){
    if(act==='pickflip'){ c.g.flipK = arg; return; }
    if(act!=='go') return; arg = arg || c.g.flipK; c.g.flipK = null; if(!arg) return;
    const r = d6(); rec('Coin flip', [r], 6, 0);
    if(arg==='gold'){ const b=num(c.gold); c.gold = r<=3 ? b*2 : 0; say(c, r<=3?`You win: gold ${b} → ${c.gold}.`:`You lose all ${b} gp.`); }
    else { const b=num(c.at[arg]); c.at[arg] = r<=3 ? b*2 : 1; say(c, r<=3?`You win: ${arg} ${b} → ${c.at[arg]}.`:`You lose: ${arg} drops to 1.`); }
    c.g.q.shift(); run(c);
  },
  slot(c, act){
    if(act!=='go') return;
    const kind = (c.wpn.kind || '').toLowerCase() || (/(sword|saber|scimitar|falchion|rapier|gladius|epee|foil|dagger|dirk|sax|kukri|poniard|main gauche)/i.test(c.wpn.n||'') ? 'sword' : '');
    c.g.slotDone = c.g.slotDone || {};
    if(!kind){ say(c,'Only a sword or dagger reacts to the slot. Nothing happens.'); c.g.q.shift(); return run(c); }
    if(c.g.slotDone[c.wpn.n]){ say(c,'This weapon has already been in the slot.'); c.g.q.shift(); return run(c); }
    c.g.slotDone[c.wpn.n] = 1; const r1 = d6(), r2 = d6(), r = r1 + r2, s = book(c).SLOT[r]; rec('Sword slot', [r1, r2], 6, 0);
    say(c, `Slot (${r}): ${s.n}.`);
    if(s.melt){ c.wpn = {n:'Bare hands', d:1, a:0, kind:''}; }
    if(s.mod){ for(const k in s.mod){ c.g.mods[k] = typeof s.mod[k]==='number' ? num(c.g.mods[k]) + s.mod[k] : s.mod[k]; } if(s.mod.diceMul) c.g.mods.diceMul = 2; }
    c.g.q.shift(); run(c);
  },
  vault(c, act, arg){
    if(act!=='go' || !arg) return; const n = Math.max(1, Math.min(25, num(arg)));
    const used = api.shared('bcVault'); if(used.includes(n)) say(c, `Another of your heroes already opened box ${n}. The book asks you to pick a different one.`);
    if(!used.includes(n)) used.push(n); api.saveShared();
    say(c, `You open box ${n}.`); c.g.q.shift(); enter(c, book(c).VAULT[n]);
  },
  climb(c, act){
    if(act!=='go') return;
    const r = daro(), t = sum(r) + num(c.at.DEX) + num(c.at.LK); rec('Climb out', r, 6, num(c.at.DEX)+num(c.at.LK));
    if(t>30){ say(c, `Climb: ${t}, over 30. You get out.`); c.g.q.shift(); return enter(c,'22C'); }
    say(c, `Climb: ${t}, not enough. Roll for a wandering monster, then try again.`);
    c.g.q.unshift({t:'wm'}); run(c);
  }
};

/* ---------- player actions ---------- */
const A = {
  gstart(c){ const k = keyFor(c); if(k) start(c, k); },
  ggo(c, to){ const st = c.g.q[0], from = c.g.sec;
    if(st && st.t==='go' && from){ const o = st.o.find(x=>x[1]===to), l = o ? o[0] : '', d = dirOf(l);
      if(d){ const M = mapOf(c, c.g.book); M.d = M.d || {}; M.d[from+'>'+to] = d; } c.g.lastDir = d || ''; c.g.lastMove = true; }
    enter(c, to); },
  gchoose(c, i){ const st = c.g.q[0]; const o = st && st.o && st.o[i]; if(!o || (o[2] && ![].concat(o[2]).every(x=>test(c,x)))) return; c.g.q.shift(); c.g.q.unshift(...o[1]); run(c); },
  gsr(c, v){ const st = c.g.q.shift(); if(v==='blg') st.blg = true; if(v==='marm') st.marm = true; const ok = srWith(c, st).ok; c.g.q.unshift(...(ok?st.pass:st.fail)); run(c); },
  gcheck(c){ const st = c.g.q.shift(); const r = daro(), add = st.attrs.reduce((a,k)=>a+num(c.at[k]),0), t = sum(r)+add, ok = t > st.over;
    rec(st.q, r, 6, add); say(c, `${st.q}: ${t} (needed over ${st.over}). ${ok?'Success.':'Failure.'}`); c.g.q.unshift(...(ok?st.pass:st.fail)); run(c); },
  groll(c){ const st = c.g.q.shift(); const x = st.sides ? (v => ({r:[v], t:v}))(rnd(st.sides)) : st.d==='daro' ? (r => ({r, t:sum(r)}))(daro()) : rollExpr(st.d); rec(st.q, x.r, st.sides || 6, 0); say(c, `${st.q}: ${x.t}${x.r.length>2&&st.d==='daro'?' (doubles rolled again)':''}.`);
    if(st.set) c.g.flags[st.set] = x.t * (st.setMul||1);
    let steps = st.tbl ? st.tbl[x.t] : null; if(!steps && st.ranges){ const g = st.ranges.find(([lo,hi]) => x.t>=lo && x.t<=hi); steps = g && g[2]; }
    c.g.q.unshift(...(steps || st.else || [])); run(c); },
  gdice(c){ const st = c.g.q[0]; if(!st) return; st.go = true; run(c); },
  gpush(c){ const st = c.g.q[0]; if(!st || st.t!=='pushLuck') return; let r = [d6()]; while(r[r.length-1]===6 && r.length < 20) r.push(d6()); const x = sum(r); rec('Grab', r, 6, 0); st.tot = num(st.tot) + x;
    if(st.tot >= st.limit){ say(c, `You rolled ${x}: total ${st.tot}. The snake strikes!`); c.g.q.shift(); c.g.q.unshift(...st.bust); return run(c); }
    st.wins = num(st.wins) + 1; say(c, `You rolled ${x} (total ${st.tot}) and win a gem.`); addItem(c, {name:st.prize||'Gem', value:st.value||0}); },
  gpushstop(c){ const st = c.g.q[0]; if(!st || st.t!=='pushLuck') return; c.g.q.shift(); c.g.q.unshift(...st.stop); run(c); },
  gwdice(c, v){ const st = c.g.q[0]; if(!st || st.t!=='wraithDice') return; const r = [d6(), d6()], t = r[0]+r[1]; rec('The Wraith\'s dice', r, 6, 0);
    if(t===2){ say(c, 'Death\'s heads!'); c.g.q.shift(); c.g.q.unshift(...st.lose); return run(c); }
    const ok = v==='hi' ? t >= 8 : t <= 7; st.round = num(st.round) + 1;
    if(ok){ st.won = num(st.won) + 1; addItem(c, {name:'1,000-gp gem', value:1000}); say(c, `${t}: you guessed right and win a gem.`); } else { st.lost = num(st.lost) + 1; say(c, `${t}: wrong.`); }
    if(num(st.lost) >= 2){ c.g.q.shift(); c.g.q.unshift(...st.lose); return run(c); }
    if(num(st.round) >= 3){ c.g.q.shift(); c.g.q.unshift(...st.free); return run(c); } },
  gwdquit(c){ const st = c.g.q[0]; if(!st || st.t!=='wraithDice') return; c.g.q.shift(); c.g.q.unshift(...st.free); run(c); },
  gflee(c){ const f = c.g.fight, to = book(c).rules.fleeTo; if(!f || !to) return; const n = Math.max(1, alive(f).length), a = num(c.at.SPD) > num(c.at.LK) ? 'SPD' : 'LK';
    if(savingRoll(c, n, a)){ say(c, 'You get away.'); c.g.fight = null; c.g.q.shift(); return enter(c, to); } say(c, 'You cannot get away: the fight goes on.'); f.fleeTried = f.turn; },
  gwomb(c){ const f = c.g.fight; if(!f || f.wombat) return; if(f.noPoison){ say(c, 'No poison is allowed in this fight.'); return; } f.wombat = true; say(c, 'You coat your weapon with Wombat Venom.'); },
  ggaunt(c, v){ const f = c.g.fight; if(!f) return; c.g.gauntAt = c.g.gauntAt || {};
    if(v==='punch'){ if(!gauntReady(f,'punch')) return; f.punchAt = f.turn; f.punch = true; round(c); if(c.g.fight) c.g.fight.punch = false; return; }
    if(!gauntReady(f,v)) return; const n = v==='flame' ? 3 : 2, r = roll(n); rec(v==='flame' ? 'Gauntlet flame' : 'Gauntlet dart', r, 6, 0); damageFoes(f, sum(r)); f[v+'At'] = f.turn; say(c, `${v==='flame'?'The flame':'The dart'} takes ${sum(r)} straight off ${f.name}. Foe ${alive(f).reduce((a,x)=>a+x.mr,0)}.`); syncFlag(c, f); if(!f.foes.some(x=>x.mr>0)) win(c, f); },
  gtime(c, v){ const f = c.g.fight; if(!f || !perk(c,'steward')) return; const cost = v==='age' ? 40 : 15, A = spellStat(c); if(num(c.at[A]) <= cost){ say(c, `You do not have the ${A} for that.`); return; } c.at[A] = num(c.at[A]) - cost; c.g.trip.push({a:A, d:-cost});
    if(v==='age'){ const x = alive(f)[0]; if(x) x.mr = 0; say(c, `You speed up time on ${f.name}: dead of old age (${cost} ${A}, back at 1 a turn).`); syncFlag(c, f); if(!f.foes.some(x=>x.mr>0)) win(c, f); return; }
    f.turn++; const y = youRoll(c, f); damageFoes(f, y.t); rec('A combat turn out of time', y.r, 6, y.adds); say(c, `You move faster than time: ${y.t} straight off ${f.name}. Foe ${alive(f).reduce((a,x)=>a+x.mr,0)}.`); syncFlag(c, f); afterRound(c, f, 0); },
  gescape(c){ const f = c.g.fight; if(!f || !f.escape) return; if(f.escape.spell){ const k = [].concat(f.escape.spell).find(x => castable(c).includes(x)); if(!k) return; payCast(c, k); } say(c, f.escape.say || 'You break away.'); c.g.fight = null; c.g.q.shift(); enter(c, f.escape.to); },
  gthrow(c){ const f = c.g.fight; if(!f || !f.thrw || f.thrownTurn===f.turn) return; const T2 = f.thrw; if(T2.once) f.thrown = true; f.thrownTurn = f.turn;
    if(savingRoll(c, T2.lvl, T2.attr)){ say(c, T2.hit || 'A perfect throw into the soft spot!'); c.g.fight = null; c.g.q.shift(); return enter(c, T2.to); }
    say(c, 'You miss.'); if(T2.lose){ const old = c.wpn; const d = c.g.items.find(i=>i.weapon && isDagger(i.weapon)); if(d && !isDagger(old)){ c.g.items = c.g.items.filter(i=>i!==d); say(c, `Your ${d.weapon.n} is gone.`); } else { say(c, `Your ${old.n} is gone.`); c.wpn = {n:'Bare hands', d:1, a:0}; } } },
  gleech(c){ if(!num(c.g.leeches)) return; c.g.leeches--; c.at.CON = num(c.at.CON) - 2; say(c, `You tear a leech off: 2 CON. ${c.g.leeches} left. CON ${c.at.CON}.`); checkDeath(c); },
  gburn(c){ if(!num(c.g.leeches) || c.g.burnAt===c.g.pathN) return; c.g.leeches--; c.g.burnAt = c.g.pathN; say(c, `You burn a leech off with your torch. ${c.g.leeches} left.`); },
  gwmn(c){ const st = c.g.q[0]; if(!st || st.t!=='wmfight' || !st.pend) return; const m = book(c).WM[st.r];
    if(st.pend==='count'){ const r = d6(); rec('How many '+m.name.toLowerCase(), [r], 6, 0); if(m.count==='bats' && r===1){ st.pend = 'count2'; say(c, 'A 1: add one and roll again.'); return; } st.n = m.count==='bats' ? r : (m.count==='1d6-1' ? r-1 : m.count==='1d6' ? r : rollExpr(m.count).t); say(c, `${st.n} ${m.name.toLowerCase()}.`); st.pend = null; return startWM(c, st); }
    if(st.pend==='count2'){ const r = d6(); rec('How many bats (roll again, +1)', [r], 6, 1); st.n = r + 1; say(c, `${st.n} ${m.name.toLowerCase()}.`); st.pend = null; return startWM(c, st); }
    if(st.pend==='shog'){ st.shog = savingRoll(c, 3, 'LK'); st.pend = null; return startWM(c, st); }
    if(st.pend==='dmg'){ const ex = (m.direct||m.auto).replace('1d6','d6'), x = rollExpr(ex); rec(m.name+': hits', x.r, 6, x.t - (x.r||[]).reduce((a,b)=>a+b,0)); st.dmg = x.t; st.pend = null; return startWM(c, st); } },
  gwmtbl(c){ const st = c.g.q[0]; if(!st || st.t!=='wmfight') return; const a = d6(), b = d6(); st.r = a + b; rec('Wandering monster table', [a, b], 6, 0); say(c, `Wandering monster table: ${a} + ${b} = ${st.r}.`); startWM(c, st); },
  grest(c){ const st = c.g.q[0]; if(!st || st.t!=='go' || num(c.at.ST) >= num(c.g.st0)) return; c.at.ST = num(c.at.ST) + 1; c.g.trip.push({a:'ST', d:1}); const r = d6(); rec('Rest: wandering monster check',[r],6,0);
    say(c, `You rest a turn: ST ${c.at.ST} of ${c.g.st0}. Monster check: ${r}.`); if(r===6){ say(c, 'A wandering monster finds you resting.'); c.g.q.unshift({t:'wmfight'}); return run(c); } },
  gwm(c){ const st = c.g.q.shift(); const r = d6(); rec('Wandering monster check',[r],6,0);
    if(r===(st.on||6)){ say(c, `Monster check: ${r}, a wandering monster!`); if(st.half) c.g.halfNext = true; if(st.halfFirst) c.g.halfFirstNext = true;
      c.g.q.unshift(...(st.slip ? [{t:'roll', d:'1d6', q:'Your weapon is still slimy: a 1 or 2 means it slips from your grasp', tbl:{1:[{t:'slipRoll'}], 2:[{t:'slipRoll'}]}}] : []), {t:'wmfight'}); }
    else say(c, `Monster check: ${r}, all quiet.`);
    run(c); },
  gsit(c){ const st = c.g.q.shift(), r = roll(3); let n = sum(r); rec(st.monkey ? 'Monkey ring' : 'Your situation', r, 6, 0);
    if(st.monkey){ if((c.g.sits||[]).includes(n)){ say(c, `Three dice: ${n}. You have already been to ${n}A, so your trip is over.`); return enter(c, '2A'); } say(c, `Three dice: ${n}. On to ${n}A.`); return enter(c, n+'A'); }
    const last = (c.lastSit||{})[c.g.book]; let extra = '';
    if(last && n === last){ n = n >= 18 ? 3 : n+1; extra = ` Same as last time, so you go on to ${n}A.`; }
    say(c, `Three dice: ${sum(r)}.${extra}`); enter(c, n+'A'); },
  gfight(c){ round(c); },
  grule(c, k, w){ const r = rulList(c).find(x => x.k===k); if(!r || !['a','b'].includes(w)) return; c.g.rul = c.g.rul || {}; if(rulOf(c, k)===w) return; c.g.rul[k] = w; say(c, 'Ruling changed: ' + (w==='a' ? r.a : r.b) + '.'); },
  gjabpick(c, v){ const f = c.g.fight; if(!f || !f.jabPick) return; const o = f.jabPick[+v]; f.jabPick = null; if(o){ say(c, `The Jabberwock destroys your ${o[1]}.`); jabKill(c, o[0]); } },
  gfightpre(c){ const f = c.g.fight; if(!f) return; const k = fightPre(c, f); if(k==='crocST'){ f.crocDone = f.turn; const r = d6(); c.at.ST = num(c.at.ST) - r; rec('The struggle tires you', [r], 6, 0); say(c, `The struggle costs you ${r} ST. ST ${c.at.ST}.`); if(num(c.at.ST) <= 5){ say(c, 'You pass out: the crocodile wins.'); c.g.fight = null; c.g.q.shift(); return enter(c, '1A'); } return; } if(k==='akSR'){ if(f.akPreTurn!==f.turn+1){ f.akPreTurn = f.turn+1; f.akRes = []; } const L = akPreList(c, f, f.turn+1), i = f.akRes.length, x = margin(c, L[i][0], L[i][1]); f.akRes.push(x); say(c, x.ok ? `Level ${L[i][0]} on ${L[i][1]}: made.` : `Level ${L[i][0]} on ${L[i][1]}: missed by ${x.miss}.`); return; } if(k==='oneAt'){ f.oneTurn = f.turn+1; f.oneOk = savingRoll(c, f.oneAt.lvl, f.oneAt.attr); say(c, f.oneOk ? 'You face them one at a time this round.' : 'They all come at you this round.'); return; }
    if(k==='dodgeTal'){ f.dtTurn = f.turn+1; const t = dodgeTalOf(c, f), x = srDo(c, 1, t + '~DEX'); const lv = x.ok ? Math.max(1, Math.floor((num(x.tot) - 15) / 5)) : 0; f.dtSkip = lv; say(c, lv ? `You made a level ${lv} roll on your ${t} talent: ${Math.min(lv, alive(f).length-1)} of them cannot reach you this round.` : 'You fail to dodge them this round.'); return; } if(k==='preSR'){ f.preTurn = f.turn+1; if(!savingRoll(c, f.preSR.lvl||1, f.preSR.attr)){ say(c, f.preSR.say || 'You miss your saving roll.'); if(f.preSR.hits){ const h = hurt(c, f.preSR.hits, true); f.log.unshift(`Round ${f.turn+1}: you are caught and take ${h}.`); checkDeath(c); } else { c.g.fight = null; c.g.q.shift(); return enter(c, f.preSR.fail); } } else say(c, 'You make it.'); return; }
    if(k==='foeSR'){ f.foeTurn = f.turn+1; const r = daro(), tot = sum(r) + num(f.foeSR.val), need = 15 + 5*num(f.foeSR.lvl), fum = r.length===2 && r[0]+r[1]===3; rec(f.foeSR.label || `${f.name}'s saving roll`, r, 6, num(f.foeSR.val), (tot>=need && !fum) ? 'Made it' : 'Missed');
      if(tot < need || fum){ say(c, `${f.foeSR.label || f.name+'\'s saving roll'}: ${tot}, needed ${need}. ${f.foeSR.say || 'He falls!'}`); for(const x of f.foes) x.mr = 0; f.fellWin = true; } else say(c, `${f.foeSR.label || f.name+'\'s saving roll'}: ${tot}, needed ${need}. He keeps his footing.`); return; }
    if(k==='youSR'){ f.youTurn = f.turn+1; if(f.youSR.to && !f.youSR.pass) f.youSR.pass = [{t:'goto', to:f.youSR.to}]; normLv(c, f.youSR); const x = srDo(c, f.youSR.lvl||1, f.youSR.attr||'LK'); if(c.g.over) return;
      if(x.ok && f.youSR.pass){ akSync(c, f); c.g.fight = null; c.g.q.shift(); c.g.q.unshift(...f.youSR.pass); return run(c); }
      if(!x.ok && !f.youSR.pass){ if(f.youSR.halve){ f.halfNow = true; say(c, f.youSR.say || 'You are off balance: your attack is halved this round.'); } else { c.g.fight = null; c.g.q.shift(); c.g.q.unshift(...(f.youSR.fail||[])); return run(c); } }
      if(f.fellWin){ /* he has fallen and you kept your footing */ } return; } if(k==='drownSR'){ f.drownTurn = f.turn+1; if(drownSR(c, f, f.whirl)) say(c, 'You keep your head above water.'); checkDeath(c); return; } if(k==='silentSR'){ f.silentTurn = f.turn+1; const face = Math.floor(armor(c)/T.armMul(c)); if(f.silentLvl==null) f.silentLvl = face; f.silentOk = f.silentLvl <= 0 || savingRoll(c, f.silentLvl, 'DEX'); say(c, f.silentOk ? 'You fight silently this round.' : 'They hear you this round.'); return; } if(k==='webSR'){ f.webTurn = f.turn+1; f.webEntTurn = null; f.webEntLost = false; const lvl = num(f.web) + f.turn, m = margin(c, lvl, 'DEX'); if(!m.ok){ const b = num(c.at.DEX); c.at.DEX = b - m.miss; c.g.trip.push({a:'DEX', d:-m.miss}); say(c, `The web slows you: DEX ${b} → ${c.at.DEX}.`); } else say(c, 'You keep clear of the web.'); if(num(c.at.DEX) >= 0) f.webEntTurn = f.turn+1; return; } if(k==='webEnt'){ f.webEntTurn = f.turn+1; const lvl = num(f.web) + f.turn; f.webEntLost = !savingRoll(c, lvl, 'DEX'); say(c, f.webEntLost ? 'You are entangled and cannot fight this round.' : 'You struggle free enough to fight.'); return; } if(k==='dodgeSR'){ f.dsrTurn = f.turn+1; f.dsrOk = savingRoll(c, 2, f.dodge||'LK'); say(c, f.dsrOk ? 'You dodge: now strike.' : 'You fail to dodge: you will trade blows this round.'); } else if(k==='blind'){ if(!savingRoll(c,1,'LK')){ say(c,'You miss your saving roll.'); c.g.fight = null; c.g.q.shift(); return enter(c, '4G'); } f.blindSR = true; say(c,'You keep your feet: now swing.'); } else if(k==='venom'){ f.venomPending = false; f.venomRolled = true; const r = d6(); rec('Snake venom', [r], 6, 0); f.poisoned = r >= 4; say(c, f.poisoned ? `Venom die ${r}: the snake is poisonous.` : `Venom die ${r}: the snake is not poisonous.`); } else if(k==='web'){ f.webDone = true; if(!savingRoll(c,1,'LK')){ f.half = true; say(c,'Caught in the web: you fight at half strength until the spider dies.'); } else say(c,'You avoid the web.'); } else if(k==='slip'){ f.slipTried = f.turn; if(savingRoll(c,1,book(c).rules.slipAttr||'LK')){ c.g.slip=false; say(c,'You grab your weapon back.'); } else say(c,'You fail to reach your weapon: bare hands this round.'); } },
  gmad(c){ const st = c.g.q[0]; if(!st) return; if(st.t==='go'){ const oo = st.o.filter(o=>!o[2] || [].concat(o[2]).every(x=>test(c,x))), o = oo[rnd(oo.length)-1]; say(c, `The Mad Hat picks: ${o[0]}.`); return A.ggo(c, o[1]); } if(st.t==='choose'){ const ok = st.o.map((o,i)=>[o,i]).filter(([o])=>!o[2] || [].concat(o[2]).every(x=>test(c,x))); const [o,i] = ok[rnd(ok.length)-1]; say(c, `The Mad Hat picks: ${o[0]}.`); return A.gchoose(c, i); } },
  gfire(c){ const f = c.g.fight; if(!f) return; f.fire = true; round(c); },
  gblink(c){ const f = c.g.fight; if(!f || c.g.flags.blinked) return; c.g.flags.blinked = true; f.blink = true; round(c); },
  gprot(c){ const f = c.g.fight; const it = c.g.items.find(i=>i.k==='prot' && i.uses>0); if(!f || !it) return; it.uses--; if(it.uses<=0) c.g.items = c.g.items.filter(i=>i!==it); f.twice = true; say(c, 'You drink the potion of the protagonist: you roll twice this round and keep the better.'); round(c); },
  gsling(c){ const f = c.g.fight; const it = c.g.items.find(i=>i.k==='sling' && i.uses>0); if(!f || !it) return; f.turn++; it.uses--; if(savingRoll(c, 2, 'DEX')){ damageFoes(f, 10); say(c, `Your slingshot pebble hits for 10. ${f.name} has ${alive(f).reduce((a,x)=>a+x.mr,0)} left. ${it.uses} pebbles left.`); } else say(c, `Your pebble misses. ${it.uses} pebbles left.`); syncFlag(c, f); afterRound(c, f, 0); },
  gdodge(c){ round(c, 'dodge'); },
  grun(c){ runAway(c); },
  gaccept(c){ c.g.pendOffer = false; c.g.fight = null; c.g.q.shift(); enter(c, '5A'); },
  gdecline(c){ c.g.pendOffer = false; },
  gcust(c, act, arg){ const st = c.g.q[0]; if(!st || st.t!=="custom" || !CUSTOM[st.fn]) return; CUSTOM[st.fn](c, act, arg); },
  gcast(c, k){ const st = c.g.q.shift();
    if(k==='none'){ c.g.q.unshift(...(st.else||[])); return run(c); }
    if(k && k.slice(0,3)==='opt'){ c.g.q.unshift(...st.opts[+k.slice(3)][1]); return run(c); }
    if(!canCast(c,k)){ c.g.q.unshift(st); return; }
    if(!payCast(c, k)){ if(st.else){ c.g.q.unshift(...st.else); } else { c.g.q.unshift(st); } return run(c); }
    c.g.q.unshift(...((st.map && st.map[k]) || st.any || st.else || [])); run(c); },
  gfspell(c, k){ spellRound(c, k); },
  gcharm(c, v){ const f = c.g.fight; if(!f) return;
    if(v==='arm' && num(c.g.flags.ch_arm) > 0){ c.g.flags.ch_arm--; const k = d6() + 1; rec('Armband of Power: Strength times', [k-1], 6, 1); f.armNow = {turn:f.turn+1, k}; say(c, `The Armband of Power: your Strength is multiplied by ${k} next round (${c.g.flags.ch_arm} charge${c.g.flags.ch_arm===1?'':'s'} left).`); }
    if(v==='cap' && num(c.g.flags.ch_cap) > 0){ c.g.flags.ch_cap--; f.capNow = f.turn + 1; say(c, `The Cap of Phantoms: invisible next round, your combat total doubled (${c.g.flags.ch_cap} charge${c.g.flags.ch_cap===1?'':'s'} left).`); } },
  gfortune(c, v){ const f = c.g.fight; if(!f) return;
    if(v==='fight' && num(c.g.flags.dieFight) > 0){ c.g.flags.dieFight = num(c.g.flags.dieFight) - 1; f.extraD = 1; say(c, 'The fortune stones: one extra die for the rest of this fight.'); }
    if(v==='round' && num(c.g.flags.dieRound) > 0){ c.g.flags.dieRound = num(c.g.flags.dieRound) - 1; f.extraD1 = f.turn + 1; say(c, 'The fortune stones: one extra die next round.'); }
    if(v==='mr' && num(c.g.flags.mrOnce)){ const a = num(c.g.flags.mrOnce), x = alive(f)[0]; c.g.flags.mrOnce = 0; if(x){ x.mr = Math.max(1, x.mr + a); x.mr0 = Math.max(1, num(x.mr0) + a); say(c, `The fortune stones: its rating is now ${x.mr}.`); } } },
  gthrow(c){ const f = c.g.fight; if(!f || f.thrown || !(hasItem(c,'singlekill') || (c.wpn && c.wpn.k==='singlekill'))) return; f.thrown = true; const x = alive(f)[0]; if(!x) return; x.mr = 0; say(c, `You yell "Singlekill!" and throw: it strikes home and kills one ${f.name.replace(/s$/,'').toLowerCase()} outright. You'll recover the spear after the fight.`); syncFlag(c, f); afterRound(c, f, 0); },
  gnum(c, v){ if(v===''||v==null){ const el = document.getElementById('gnum'); v = el ? el.value : 0; } const st = c.g.q[0]; let n = Math.round(num(v)); n = Math.max(st.min||0, Math.min(st.max||9999, n)); if(st.maxGold) n = Math.min(n, Math.floor(num(c.gold))); c.g.q.shift();
    c.g.flags[st.k] = st.sum ? num(c.g.flags[st.k]) + n : n; if(st.money && n){ addMoney(c, n, 'gp'); markK(c, 'find'); mark(c, `${n} gp`); } say(c, `${st.say||'You choose'} ${n}.`); c.g.q.unshift(...(st.then||[])); run(c); },
  gpick(c, a){ const st = c.g.q[0]; st.got = st.got || []; if(st.got.includes(a)) return;
    if(st.op==='swap'){ st.got.push(a); if(st.got.length < 2) return; const [x, y] = st.got, t = c.at[x]; c.at[x] = c.at[y]; c.at[y] = t; say(c, `You swap ${x} and ${y}: ${x} ${c.at[x]}, ${y} ${c.at[y]}.`); c.g.q.shift(); return run(c); }
    if(st.op==='curse'){ const r = d6(); rec('Curse', [r], 6, 0); const b = num(c.at[a]); c.at[a] = b - r; c.g.trip.push({a, d:-r}); say(c, `${a} ${b} → ${c.at[a]} until you are cured.`); c.g.q.shift(); return run(c); }
    const b = num(c.at[a]); c.at[a] = st.op==='double' ? b*2 : b + num(st.v); if(st.trip) c.g.trip.push({a, d:c.at[a]-b}); if(a==='CON'){ c.max.CON = st.op==='double' ? num(c.max.CON)*2 : num(c.max.CON)+num(st.v); }
    say(c, `${a} ${b} → ${c.at[a]}.`); st.got.push(a); if(st.got.length >= (st.n||1)){ c.g.q.shift(); run(c); } },
  gsrmax(c){ const st = c.g.q.shift(), r = daro(), dice = sum(r), RS = T.R(c).sr, at = RS.luckOnly ? 'LK' : (st.attr||'LK'), val = num(c.at[at]), lv = RS.levelAdd ? T.lvl(c) : 0, tot = dice + val + lv;
    let L = 0; const bad = (RS.min && dice < RS.min) || (RS.fumble && r.length===2 && dice===3) || (RS.floor4 && dice < 4); if(!bad){ while(tot >= 15 + 5*(L+1)) L++; }
    c.ap = num(c.ap) + dice*Math.max(1,L); rec(`Highest saving roll on ${st.attr||'LK'}`, r, 6, val);
    say(c, `You roll ${dice} ${sg(val)} = ${tot}: ${L ? `good for a level ${L} saving roll` : 'not even a first-level saving roll'}.`);
    c.g.q.unshift(...(st.tbl[Math.min(L, 3)] || [])); run(c); },
  gclimb(c){ const st = c.g.q[0], lvl = st.lvl || (num(c.at.ST) >= 20 ? 1 : 2); st.n = num(st.n) + 1;
    if(!savingRoll(c, lvl, st.attr || 'LK')){ c.g.q.shift(); say(c, `You slip on hold ${st.n} and fall.`); return enter(c, st.fall); }
    say(c, `Hold ${st.n} of 5: you hang on.`); if(st.n >= 5){ c.g.q.shift(); return enter(c, st.top); } },
  glasso(c, act){ const st = c.g.q[0];
    if(act==='quit'){ c.g.q.shift(); return enter(c, st.quit); }
    if(savingRoll(c, 2, 'DEX')){ c.g.q.shift(); return enter(c, st.win); }
    c.at.ST = num(c.at.ST) - 1; c.g.trip.push({a:'ST', d:-1}); say(c, `You miss. ST ${c.at.ST}.`); if(num(c.at.ST)<=0) finish(c,'dead'); },
  gambush(c){ const st = c.g.q[0]; if(st.left==null) st.left = st.n || 3; let n = st.left;
    const y = youRoll(c, {turn:1}); rec('Ambush', y.r, 6, y.adds);
    if(y.t >= 25){ n--; st.left = n; c.ap = num(c.ap) + 25; say(c, `You strike an ape as it crawls out: ${y.t}. Dead (+25 AP).`); if(n > 0) return; }
    else say(c, `Your strike of ${y.t} does not kill it. The other apes pile into the room.`);
    c.g.q.shift();
    if(n===0){ say(c,'All three apes are dead.'); return enter(c, st.win); }
    c.g.flags.apes = n; if(castable(c).length) return enter(c, st.magic);
    say(c, 'You have no spell to use, so you fight the rest with your weapon.'); enter(c, st.fight); },
  gcoins(c){ const st = c.g.q.shift(), a = d6(), b = d6(), cap = st.chart[a-1][b-1];
    rec('Poisoned-coin chart', [a, b], 6, 0);
    if(st.pick && a!==b && st.chart[b-1][a-1]!==cap){ const cap2 = st.chart[b-1][a-1]; say(c, `You rolled ${a} and ${b}: the chart gives ${cap} one way and ${cap2} the other.`);
      c.g.q.unshift({t:'choose', q:'Which die gives the row?', o:[[`The ${a} as the row: ${cap}`, [{t:'coinRes', cap, then:st.then}]], [`The ${b} as the row: ${cap2}`, [{t:'coinRes', cap:cap2, then:st.then}]]]}); return run(c); }
    coinsResolve(c, cap, st.then, a, b); },
  ghh(c, k){ const st = c.g.q[0]; st.tries = num(st.tries); st.dmg = num(st.dmg);
    if(k==='none' || !canCast(c,k)){ c.g.q.shift(); c.g.flags.apes = 3 - Math.min(2, Math.floor(st.dmg/25)); c.g.flags.hhKilled = 3 - c.g.flags.apes; say(c,'Your Hidey Hole wears off.'); return enter(c, st.fail); }
    if(payCast(c, k)) st.dmg += spellDamage(c, k); st.tries++; say(c, `Total spell damage so far: ${st.dmg} of 75.`);
    if(st.dmg >= 75){ c.g.q.shift(); c.ap = num(c.ap) + 75; say(c, 'The ape-demons are dead. +75 AP.'); return enter(c, st.win); }
    if(st.tries >= 3 || !castable(c).length){ c.g.q.shift(); c.g.flags.apes = 3 - Math.min(2, Math.floor(st.dmg/25)); c.g.flags.hhKilled = 3 - c.g.flags.apes; say(c,'Your Hidey Hole wears off.'); return enter(c, st.fail); } },
  gplus(c){ c.g.plus10 = !c.g.plus10; },
  gwield(c, id){ const it = c.g.items.find(i=>i.id===id); if(!it || !it.weapon) return; const old = c.wpn; if(old && old.cursed){ say(c, `You set ${old.n} aside for another weapon. Its curse animates the blade and it slays you.`); return finish(c, 'dead'); } c.wpn = Object.assign({}, it.weapon); c.g.items = c.g.items.filter(i=>i!==it); if(old && old.n!=='Bare hands') c.g.items.push({id:Math.random().toString(36).slice(2,8), name: old.n + ' (' + old.d + ' dice' + (old.a?' '+sg(old.a):'') + ')', value:0, uses:1, weapon: old, k: old.k||''}); say(c, `You now fight with the ${c.wpn.n}.`); },
  guse(c, id){
    const it = c.g.items.find(i=>i.id===id); if(!it) return;
    if(it.use==='wear'){ const on = !it.worn; it.worn = on; const sgn = on ? 1 : -1; for(const k in (it.wear||{})){ if(k==='arm'){ if(on){ it.prevArm = c.arm; c.arm = {n:it.name, h:it.wear.arm}; } else { c.arm = it.prevArm || {n:'None', h:0}; } } else if(k==='sh'){ if(on){ it.prevSh = c.sh; c.sh = {n:it.name, h:it.wear.sh}; } else { c.sh = it.prevSh || {n:'None', h:0}; } } else if(k==='armAdd'){ c.g.mods.armor = num(c.g.mods.armor) + sgn*it.wear.armAdd; } else if(k==='noArmor'){ if(on){ it.prevArm = c.arm; c.arm = {n:'None', h:0}; } else if(it.prevArm) c.arm = it.prevArm; } else { c.at[k] = num(c.at[k]) + sgn*it.wear[k]; } } say(c, on ? `You put on the ${it.name}.` : `You take off the ${it.name}.`); return; }
    if(it.use==='dbl'){ const on = !it.worn; it.worn = on; if(on){ it.add = {}; for(const k of ATTRS(c)){ it.add[k] = num(c.at[k]); c.at[k] = num(c.at[k])*2; } if(c.max){ it.addMax = num(c.max.CON); c.max.CON = num(c.max.CON)*2; } } else { for(const k in (it.add||{})) c.at[k] = num(c.at[k]) - it.add[k]; if(c.max && it.addMax) c.max.CON = num(c.max.CON) - it.addMax; checkDeath(c); } say(c, on ? `You put on the ${it.name}: every attribute doubled.` : `You take off the ${it.name}.`); return; }
    if(it.use==='pep'){ for(const t of [...c.g.trip]){ if(t.a!=='CON' && t.a!=='WIZ' && t.d < 0){ c.at[t.a] = num(c.at[t.a]) - t.d; c.g.trip = c.g.trip.filter(x=>x!==t); } } it.uses--; say(c, 'The potion of peppiness restores your attributes.'); }
    if(it.use==='healLvl'){ const b = num(c.at.CON); c.at.CON = Math.min(num(c.max.CON), b + T.lvl(c)); it.uses--; say(c, `${it.name}: CON ${b} → ${c.at.CON}.`); }
    if(it.use==='hat'){ const on = !c.g.flags.madhat; c.g.flags.madhat = on; for(const k of ATTRS(c)) c.at[k] = num(c.at[k]) + (on ? 2 : -2); say(c, on ? 'You put on the Mad Hat: +2 to every attribute, but you must choose your way at random.' : 'You take off the Mad Hat.'); return; }
    if(it.use==='heal'){ const b = num(c.at.CON); c.at.CON = Math.min(num(c.max.CON), b + num(it.heal||999)); if(it.wiz && c.max && c.at.WIZ!=null) c.at.WIZ = Math.min(num(c.max.WIZ)||num(c.at.WIZ)+it.wiz, num(c.at.WIZ) + it.wiz); it.uses--; say(c, `${it.name}: CON ${b} → ${c.at.CON}.`); }
    if(it.use==='wiz'){ const b = num(c.at.WIZ); c.at.WIZ = num(c.max.WIZ) ? Math.min(num(c.max.WIZ), b + num(it.wizN||999)) : b + num(it.wizN); it.uses--; say(c, `${it.name}: WIZ ${b} → ${c.at.WIZ}.`); }
    if(it.use==='healD'){ const r = d6(), b = num(c.at.CON); rec('Healing potion', [r], 6, 0); c.at.CON = Math.min(num(c.max.CON), b + r); it.uses--; say(c, `You drink the healing potion: CON ${b} → ${c.at.CON}.`); }
    if(it.use==='sandwich'){ it.uses--; if(savingRoll(c, 1, 'LK')){ c.at.CON = num(c.at.CON) + 1; c.at.ST = num(c.at.ST) + 1; c.g.trip.push({a:'CON', d:1}, {a:'ST', d:1}); say(c, 'It tastes good: +1 CON and ST for the rest of the adventure.'); } else { const r = d6(); rec('Tainted sandwich', [r], 6, 0); c.at.CON = Math.max(1, num(c.at.CON) - r); say(c, `It is tainted: you spit it out, poisoned. CON ${c.at.CON}.`); } }
    if(it.use==='wpoison'){ const r = d6(); rec('Weapon poison', [r], 6, 0); c.g.flags.rmPoison = r; it.uses--; say(c, `You spread the poison on your blade: +${r} in your next fight.`); }
    if(it.use==='aspirin'){ c.at.CON = num(c.max.CON); it.uses--; say(c,`Magic aspirin: CON back to ${c.at.CON}.`); }
    if(it.use==='vitamin'){ c.at.CON = num(c.at.CON)*2; c.max.CON = num(c.max.CON)*2; it.uses=0; say(c,`Vitamin pill: CON doubled to ${c.at.CON}.`); }
    if(it.use==='stone'){ const r=d6(); if(r<=4){ it.value*=2; say(c,`You press the button (${r}): the stone is now worth ${it.value} gp.`); } else { it.uses=0; say(c,`You press the button (${r}): the stone vanishes.`); } }
    if(it.use==='potion'){ c.g.potion = true; it.uses--; say(c,'Strength tripled, but each combat round costs 1 CON until you take the antidote.'); }
    if(it.use==='antidote'){ c.g.potion = false; it.uses--; say(c,'The antidote ends the potion.'); }
    if(it.use==='wand' && c.g.fight){ for(const x of c.g.fight.foes) x.mr = 0; it.uses=0; say(c,'The wand kills your foe outright.'); win(c, c.g.fight); }
    if(it.use==='wand' && !c.g.fight) return;
    if(it.use==='teleportOut'){ if(c.g.fight){ say(c, 'Not in the middle of a fight.'); return; } c.g.items = c.g.items.filter(i=>i!==it); say(c, `${it.name}: you teleport out of the dungeon.`); return finish(c, 'out'); }
    if(it.uses<=0) c.g.items = c.g.items.filter(i=>i!==it);
  },
  gstall(c){ const f = c.g.fight; if(!f) return; say(c, `Neither of you can hurt the other, so the ${f.name} gives up and slinks off. No AP and no treasure. (A house rule: the book has no rule for this.)`); c.g.fight = null; c.g.q.shift(); c.g.q.unshift(...(f.win||[])); run(c); },
  gquit(c){ c.g = null; },
  grewind(c, i){ if(!c.g || !c.g.over) return; snapBack(c, i, enter); },
  gnew(c){ api.newHero(c); }
};

/* ---------- view ---------- */

/* the last few sections you arrived at, kept so that after a death you can go back and try again */
const SNAPS = 6;
function snapTake(c, id, line){ const g = c.g; if(!g) return; const L = g.snaps || [];
  if(L.length && L[L.length-1].sec === String(id) && L[L.length-1].n === (c.path||[]).length) return;
  const d = JSON.stringify(c, (k, v) => (k === 'maps' || k === 'snaps') ? undefined : v);
  L.push({sec:String(id), line, n:(c.path||[]).length, d}); g.snaps = L.slice(-SNAPS); }
function snapBack(c, i, go){ const g = c.g, L = (g && g.snaps) || [], x = L[num(i)]; if(!x) return false; const keep = L.slice(0, num(i)), maps = c.maps, d = JSON.parse(x.d);
  for(const k of Object.keys(c)) if(k !== 'maps') delete c[k]; Object.assign(c, d); c.maps = maps; c.g.snaps = keep; say(c, `You go back to section ${x.lab || x.sec} and try again.`); go(c, x.sec); return true; }
/* a section that only ends the adventure is no place to go back to */
const doomSec = (c, id) => { const sec = book(c).S[id]; const st = sec && sec.s; if(!Array.isArray(st) || !st.length) return false; return st.some(x => x && x.t==='end') && st.every(x => x && ['note','end','flag','unflag','setFlag','hits','stat','ap','loseGear','drop','st','sk','lk'].includes(x.t)); };
function recap(c, lab){ const g = c.g, L = (g.snaps || []).map((x, i) => Object.assign({i}, x)).filter(x => !doomSec(c, x.sec)).reverse(), ev = g.log.slice(0, 10).reverse();
  const trail = (c.path || []).slice(-8).map(x => esc(lab(x)));
  return `<div class="grecap"><h4>How it happened</h4><ol class="glast">${ev.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${trail.length ? `<p class="hint">Your last steps: ${trail.join(' → ')}</p>` : ''}
  ${L.length ? `<h4>Go back and try again</h4><p class="hint">Back to where you stood as you arrived; the dice roll afresh.</p><div class="gopts">${L.map((x, j) => { const i = x.i; return `<button data-a="grewind" data-v="${i}"><span>${j===0?'Try section '+esc(lab(x.sec))+' again':'Back to section '+esc(lab(x.sec))}</span><b>${esc(x.line)}</b></button>`; }).join('')}</div>` : ''}</div>`; }
function summary(c){
  const g = c.g, secs = new Set(), lab = id => book(c).sectionLabel ? book(c).sectionLabel(id) : id;
  const start = c.path.length - (g.pathN||0); c.path.slice(Math.max(0,start)).forEach(x=>secs.add(lab(x)));
  const gold = num(c.gold) - num(g.gold0), finds = g.items.filter(i=>i.id!=='kit').map(i=>i.name);
  const rows = [['Sections', secs.size], ['Foes beaten', (g.beat||[]).length ? (g.beat||[]).map(esc).join(', ') : 'none'], ['Treasure', finds.length ? finds.map(esc).join(', ') : 'none'], ['Gold', (gold>=0?'+':'')+gold+' gp'], ['Adventure points', '+'+(num(c.ap)-num(g.ap0))]];
  return `<div class="gsum">${rows.map(([k,v])=>`<div class="crow"><span class="ck">${k}</span><span class="cv">${v}</span></div>`).join('')}</div>`;
}
function odds(c, f){
  const left = alive(f); if(!left.length) return '';
  let fd=0, fa=0; for(const x of left){ if(x.fd!=null){ fd += x.fd; fa += x.fa; } else { fd += T.monDice(c, x.mr, x.mr0); fa += T.monAdds(c, x.mr, f.turn+1); } }
  fd = Math.max(fd ? 1 : 0, fd + num(c.g.mods.foeDice));
  let yd = Math.max(1, num(c.wpn.d)) * (c.g.mods.diceMul||1) + (c.wpn.n!=='Bare hands' ? T.warDice(c) : 0); if(c.g.mods.flying) yd += Math.max(1, num(c.wpn.d)); if(c.g.slip && c.g.fight && c.g.fight.turn >= 1) yd = 1;
  const ya = ttAdds(c) + num(c.wpn.a) + num(c.extra) + num(c.g.mods.adds);
  let yAvg = yd*3.5 + ya; if(f.half) yAvg /= 2; const fAvg = fd*3.5 + fa, ar = armor(c);
  const sp = T.R(c).spite ? fd/6 : 0, hit = Math.round(Math.max(fAvg - yAvg - ar, sp)), con = num(c.at.CON);
  let verdict;
  if(yAvg >= fAvg + 3) verdict = '<span class="gok">You should win most rounds.</span>';
  else if(hit <= 2) verdict = 'You may lose rounds, but your armor should stop most of what gets through.';
  else if(hit >= con) verdict = `<span class="gbad">On a typical round you'd take about ${hit} hits, and you have ${con} CON. One round could kill you.${f.special==='giant'?' Dodging may be wiser.':f.noRun?'':' Think about running.'}</span>`;
  else verdict = `<span class="gbad">You'd usually lose a round, taking about ${hit} hits off your ${con} CON.</span>`;
  return `<p class="godds">You roll ${yd} ${yd===1?'die':'dice'} ${sg(ya)} (about ${Math.round(yAvg)}). ${esc(f.name)} rolls ${fd} dice +${fa} (about ${Math.round(fAvg)}). Your armor stops ${ar} a round.${T.R(c).spite?' Every 6 either side rolls is a point of spite damage that gets through.':''} ${verdict}</p>`;
}
function afflictions(c){ const g = c.g; if(!g) return ''; const D = Object.keys(g.dis||{}).map(k=>DIS_N[k]); const L = num(g.leeches);
  if(!D.length && !L) return '';
  return `<div class="gdis">${D.length?`<p class="hint"><b>Diseases:</b> ${D.map(esc).join(', ')}. The app rolls for their attacks each section and combat round.</p>`:''}${L?`<p class="hint"><b>${L} leech${L>1?'es':''}</b> on you: each section, a die of ${L} or less costs 1 CON.</p><div class="acts"><button data-a="gleech">Tear one off (2 CON)</button>${(hasKit(c,'torch')||hasKit(c,'lantern'))&&g.burnAt!==g.pathN?'<button data-a="gburn">Burn one off with your torch</button>':''}</div>`:''}</div>`; }
/* the battle card: both sides' strength as bars, and last round's totals */
const barH = (v, mx, cls) => { const p = mx > 0 ? Math.max(0, Math.min(100, Math.round(100 * v / mx))) : 0; return `<span class="bbar ${cls||''}${p<=25?' low':''}"><i style="width:${p}%"></i></span>`; };
function battleCard(c, f){ const left = alive(f), you = num(c.at.CON), ymx = num(c.max && c.max.CON) || you, ht = f.ht && f.ht.turn===f.turn ? f.ht : null;
  const FL = (f.foes||[]).map((x, i) => [x, i]), shown = FL.length > 6 ? FL.filter(([x]) => num(x.mr) > 0).slice(0, 6) : FL; const foes = shown.map(([x, i]) => { const mx = num(x.mr0) || num(x.mr); const nm = x.name || (f.foes.length > 1 ? `Foe ${i+1}` : f.name); return `<div class="bfoe${num(x.mr)<=0?' out':''}"><span class="bn">${esc(nm)}</span>${barH(num(x.mr), mx)}<span class="bv">${Math.max(0, num(x.mr))}<small>/${mx}</small></span></div>`; }).join('') + (FL.length > shown.length ? `<p class="hint">and ${FL.filter(([x]) => num(x.mr) > 0).length - shown.length} more still standing</p>` : '');
  return `<div class="bcard"><div class="bside"><div class="bhead">${esc(c.name||'You')}</div><div class="bfoe"><span class="bn">CON</span>${barH(you, ymx, 'you')}<span class="bv">${you}<small>/${ymx}</small></span></div>${ht?`<div class="bas${ht.you>ht.them?' win':''}"><small>Last round</small>${ht.you}</div>`:''}</div><div class="bvs">vs</div><div class="bside"><div class="bhead">${esc(f.name)}${left.length>1?` ×${left.length}`:''} <small>Monster Rating</small></div>${foes}${ht?`<div class="bas${ht.them>ht.you?' win':''}"><small>Last round</small>${ht.them}</div>`:''}</div></div>`; }
function stepView(c){
  const g = c.g, st = g.q[0];
  if(g.over) return `<p class="gover ${g.over==='out'?'won':''}">${esc(g.log[0]||'')}</p>${g.over!=='out' && g.over!=='away' ? recap(c, id => book(c).sectionLabel ? book(c).sectionLabel(id) : id) : ''}${summary(c)}<div class="acts">${g.over!=='out'?'<button class="go big" data-a="gnew">Roll a new hero</button>':''}<button data-a="gquit">Close this run</button></div>`;
  if(!g.fight && needsDice(c, st)){ const [lab, n] = diceLabel(c, st); return diceBtn('gdice', esc(lab), n); }
  if(g.fight){ const f = g.fight, left = alive(f);
    return `<div class="gfight">${battleCard(c, f)}${f.half?'<p class="hint">You fight at half strength.</p>':''}
    ${fightPre(c,f)?`<p class="gq">${fightPre(c,f)==='blind'?'Flailing in the dark: make your first-level saving roll on Luck before you swing.':fightPre(c,f)==='dodgeSR'?`Try to dodge the blow: a second-level saving roll on ${attrLabel(c, f.dodge)}. Make it and you strike without being hit.`:fightPre(c,f)==='venom'?'The snake has bitten you. Roll a die: 4, 5 or 6 means it is poisonous.':fightPre(c,f)==='web'?'The spider spins its web: make a first-level saving roll on Luck, or fight at half strength until it dies.':fightPre(c,f)==='drownSR'?'You are fighting in the water: make your drowning saving roll on Constitution before you swing.':fightPre(c,f)==='crocST'?'Neither of you won out this turn: roll one die and take it off your Strength.':fightPre(c,f)==='akSR'?(()=>{ const L = akPreList(c, f, f.turn+1), i = f.akPreTurn===f.turn+1 ? num(f.akRes && f.akRes.length) : 0; return `Before this round: a level ${L[i][0]} saving roll on ${attrLabel(c, L[i][1])}${L.length>1?` (${i+1} of ${L.length})`:''}.`; })():fightPre(c,f)==='oneAt'?`Try to face them one at a time: a level ${f.oneAt.lvl} saving roll on ${attrLabel(c, f.oneAt.attr)}.`:fightPre(c,f)==='dodgeTal'?`Dodge most of them: the highest saving roll you can make on your ${dodgeTalOf(c,f)} talent. Each level you make keeps one of them off you this round.`:fightPre(c,f)==='preSR'?`Before you swing: a level ${typeof f.preSR.lvl==='number'?f.preSR.lvl:'(your level)'} saving roll on ${attrLabel(c, f.preSR.attr)}.`:fightPre(c,f)==='foeSR'?esc(f.foeSR.label || `${f.name}'s saving roll`)+' first: roll it for him.':fightPre(c,f)==='youSR'?`Now your own saving roll on ${attrLabel(c, f.youSR.attr||'LK')}.`:fightPre(c,f)==='silentSR'?`Fight silently: a level ${f.silentLvl==null?Math.floor(armor(c)/T.armMul(c)):f.silentLvl} saving roll on Dexterity. Make it and their attack is halved this round.`:fightPre(c,f)==='webSR'?`The web on the ground: a level ${num(f.web)+f.turn} saving roll on Dexterity. Whatever you miss by comes off your DEX until you leave.`:fightPre(c,f)==='webEnt'?`Your Dexterity is below zero and you are tangled: a level ${num(f.web)+f.turn} saving roll on Dexterity to fight this round.`:'Make a saving roll to pick up your weapon.'}</p>${diceBtn('gfightpre', fightPre(c,f)==='blind'?'Saving roll on Luck':fightPre(c,f)==='dodgeSR'?'Saving roll: dodge':fightPre(c,f)==='venom'?'One die: is it poisonous?':fightPre(c,f)==='web'?'Saving roll: dodge the web':fightPre(c,f)==='drownSR'?'Drowning saving roll on Constitution':fightPre(c,f)==='crocST'?'One die off your Strength':fightPre(c,f)==='akSR'?'Your saving roll':fightPre(c,f)==='oneAt'?'Saving roll: one at a time':fightPre(c,f)==='dodgeTal'?'Talent roll: dodge':fightPre(c,f)==='preSR'?'Your saving roll':fightPre(c,f)==='foeSR'?'Roll his saving roll':fightPre(c,f)==='youSR'?'Your saving roll':fightPre(c,f)==='silentSR'?'Saving roll: move silently':fightPre(c,f)==='webSR'?'Saving roll on Dexterity: the web':fightPre(c,f)==='webEnt'?'Saving roll: struggle free':'Saving roll: grab your weapon', (fightPre(c,f)==='venom'||fightPre(c,f)==='crocST')?1:2)}`:f.jabPick?`<p class="gq">The Jabberwock's claws destroy an item you have equipped. Which one?</p><div class="acts">${f.jabPick.map((o,i)=>`<button class="go" data-a="gjabpick" data-v="${i}">${esc(o[1])}</button>`).join('')}</div>`:g.pendOffer?`<p>He offers to give up.</p><div class="acts"><button class="go" data-a="gaccept">Accept and let him go</button><button data-a="gdecline">Keep fighting</button></div>`:
    `${odds(c,f)}${diceBtn('gfight', f.free1&&f.turn===0?'Strike first':'Fight a round', yourDice(c), null, 'the app rolls your foe\'s dice')}<div class="acts">${num(c.g.flags.ch_arm) > 0 && !f.armNow ? '<button data-a="gcharm" data-v="arm">Clasp on the Armband of Power for the next round</button>' : ''}${num(c.g.flags.ch_cap) > 0 && !f.capNow ? '<button data-a="gcharm" data-v="cap">Put on the Cap of Phantoms for the next round</button>' : ''}${num(c.g.flags.dieFight) > 0 && !f.extraD ? '<button data-a="gfortune" data-v="fight">Use the fortune stones: an extra die for this whole fight</button>' : ''}${num(c.g.flags.dieRound) > 0 && !f.extraD1 ? '<button data-a="gfortune" data-v="round">Use the fortune stones: an extra die next round</button>' : ''}${num(c.g.flags.mrOnce) && f.turn===0 ? `<button data-a="gfortune" data-v="mr">Use the fortune stones on this foe (${num(c.g.flags.mrOnce)} to its rating)</button>` : ''}${(hasItem(c,'singlekill') || (c.wpn && c.wpn.k==='singlekill')) && !f.thrown ? '<button data-a="gthrow">Throw Singlekill (yell its name: it kills one foe)</button>' : ''}${f.magic?castable(c).filter(k=>SPELLS[k].atk).map(k=>`<button data-a="gfspell" data-v="${k}">${esc(SPELLS[k].n)} (${costLabel(c,k)})</button>`).join(''):''}${f.special==='giant'?diceBtn('gdodge','Dodge: a saving roll',2):''}${f.noRun?'':diceBtn('grun','Run for the exit: a saving roll on Luck',2)}${f.escape && f.turn >= num(f.escape.after) && (!f.escape.spell || [].concat(f.escape.spell).some(x => castable(c).includes(x))) ? `<button data-a="gescape">${esc(f.escape.label)}</button>` : ''}${f.thrw && !f.thrown && f.thrownTurn!==f.turn && (!f.thrw.need || isDagger(c.wpn) || /spear|pilum/i.test(c.wpn.n||'') || c.g.items.some(i=>i.weapon && isDagger(i.weapon))) ? diceBtn('gthrow', esc(f.thrw.label), 2) : ''}${book(c).rules.fleeTo && !f.noFlee && f.fleeTried!==f.turn && !(f.foeFree1 && f.turn===0) ? diceBtn('gflee', `Flee: a level ${Math.max(1, alive(f).length)} saving roll on ${num(c.at.SPD) > num(c.at.LK) ? 'Speed' : 'Luck'}`, 2) : ''}${hasItem(c,'wombat') && !f.wombat && !f.noPoison ? '<button data-a="gwomb">Coat your weapon with Wombat Venom</button>' : ''}${perk(c,'gauntlet') && gauntReady(f,'flame') ? diceBtn('ggaunt','War Gauntlet: flame (3 dice straight off it)',3,'flame') : ''}${perk(c,'gauntlet') && gauntReady(f,'dart') ? diceBtn('ggaunt','War Gauntlet: dart (2 dice)',2,'dart') : ''}${perk(c,'gauntlet') && gauntReady(f,'punch') ? diceBtn('ggaunt',`War Gauntlet punch: ${Math.min(10, Math.floor(num(c.at.ST)/2))} dice this round`, Math.min(10, Math.floor(num(c.at.ST)/2)),'punch') : ''}${perk(c,'steward') ? `<button data-a="gtime" data-v="age">Age it to death (40 ${spellStat(c)})</button>${diceBtn('gtime',`Move faster than time: a free combat turn (15 ${spellStat(c)})`, yourDice(c), 'fast')}` : ''}${f.fnote?`<p class="hint">${esc(f.fnote)}</p>`:''}${hasItem(c,'firering')?diceBtn('gfire','Fight a round and throw a fireball (ring of fire: +100, but you take 50)', yourDice(c)):''}${hasItem(c,'mantle')&&!c.g.flags.blinked?diceBtn('gblink','Fight a round and blink out (mantle, once)', yourDice(c)):''}${hasItem(c,'prot')?diceBtn('gprot','Drink the potion of the protagonist and fight (roll twice, keep the better)', yourDice(c)):''}${hasItem(c,'sling')?diceBtn('gsling','Shoot the slingshot instead (level 2 saving roll on DEX: 10 hits)',2):''}</div>${num(f.stall)>=8?`<p class="hint">${num(f.stall)} rounds and nobody has been hurt.</p><div class="acts"><button data-a="gstall">Let it go (no AP, no treasure)</button></div>`:''}`}</div>`; }
  if(!st) return '<p class="hint">Nothing to do here. Pick a direction.</p>';
  const L = (t, sub) => `<p class="gq">${t}</p>${sub?`<p class="hint" style="margin-top:4px">${sub}</p>`:''}`;
  switch(st.t){
    case 'go': if(c.g.flags.madhat) return `${L('Where now?', 'You are wearing the Mad Hat: the dice choose your way.')}${diceBtn('gmad','Roll to pick a way at random',1)}`; { const M = mapOf(c, c.g.book), lab = id => (book(c).sectionLabel ? book(c).sectionLabel(id) : id);
      return `${L('Where now?')}<div class="gopts">${st.o.filter(o=>!o[2] || [].concat(o[2]).every(x=>test(c,x))).map(([l,id])=>{ const n = M.n[id]; const known = n ? `<small class="gknow">${n.v>1?`Been here ${n.v} times`:'Been here'}${n.notes.length?': '+n.notes.map(esc).join(' · '):''}</small>` : ''; return `<button data-a="ggo" data-v="${esc(id)}"${n&&n.notes.includes('died here')?' class="gdanger"':''}><span>${esc(l)}${known}</span><b>${esc(lab(id))}</b></button>`; }).join('')}</div>${book(c).rules.rest && num(c.at.ST) < num(c.g.st0) ? diceBtn('grest', `Rest a turn: get 1 ST back (ST ${c.at.ST} of ${c.g.st0}), then roll for a wandering monster`, 1) : ''}`; }
    case 'choose': if(c.g.flags.madhat && st.o.length > 1) return `${L(esc(st.q||'What do you do?'), 'You are wearing the Mad Hat: the dice choose for you.')}${diceBtn('gmad','Roll to pick at random',1)}`; { const MM = mapOf(c, c.g.book); return `${L(esc(st.q||'What do you do?'))}<div class="gopts">${st.o.map((o,i)=>{ if(o[2] && ![].concat(o[2]).every(x=>test(c,x))) return '';
        /* a plain move to a section you have already seen says so, with what happened there */
        const tgs = []; { const v = x => { if(!x || typeof x!=='object') return; if(Array.isArray(x)) return x.forEach(v); if(x.t==='goto') tgs.push(x.to); if(x.t==='choose' || x.t==='go' || x.t==='cast') return; for(const k in x) v(x[k]); }; v(o[1]); }
        const uq = [...new Set(tgs)].filter(t => t!==c.g.sec), to = uq.length===1 ? uq[0] : null, n = to && MM.n[to];
        if(!to && uq.length > 1 && uq.every(t => MM.n[t])){ const dd = uq.some(t => MM.n[t].notes.includes('died here')); return `<button data-a="gchoose" data-v="${i}"${dd?' class="gdanger"':''}><span>${esc(o[0])}<small class="gknow">You have seen every way this can turn out${dd?', and one of them killed you':''}</small></span>${o[3]?`<b>${esc(o[3])}</b>`:''}</button>`; }
        const known = n ? `<small class="gknow">${n.v>1?`Been here ${n.v} times`:'Been here'}${n.notes.length?': '+n.notes.map(esc).join(' · '):''}</small>` : '';
        return `<button data-a="gchoose" data-v="${i}"${n&&n.notes.includes('died here')?' class="gdanger"':''}><span>${esc(o[0])}${known}</span>${o[3]?`<b>${esc(o[3])}</b>`:''}</button>`; }).join('')}</div>`; }
    case 'sr': { const RS = T.R(c).sr, L1 = st.lvl||1; let at = RS.luckOnly ? 'LK' : (st.attr||'LK');
      if(at==='MDEX') c.at.MDEX = Math.max(1, num(c.at.DEX) - num(c.g.flags.akDexPen));
      if(at.includes('~')){ const [ts, fb] = at.split('~'), have = ts.split('/').filter(k => c.tal && num(c.tal[k]) > 0); if(have.length){ const k = have.reduce((a,b) => num(c.tal[b]) > num(c.tal[a]) ? b : a); c.at[k] = num(c.tal[k]); try { return `${L(`Make your saving roll: level ${L1} on your ${k} talent`, `Needs ${15+5*L1} with your ${k} talent of ${c.tal[k]} added. About ${T.chance(c, L1, k)}%.`)}${diceBtn('gsr','Roll your saving roll',2,null,'doubles add and roll again')}`; } finally { delete c.at[k]; } } at = fb; } return `${L(`Make your saving roll: level ${L1} on ${at}${RS.luckOnly && (st.attr||'LK')!=='LK' ? ` (the book says ${st.attr}; 1st edition uses Luck)` : ''}`, `Needs ${15+5*L1} with your ${at} of ${num(c.at[at])} added; ${RS.min ? `the dice must show at least ${RS.min}` : 'a roll of 3 always fails'}${RS.levelAdd ? `; if you miss, your level (${T.lvl(c)}) is added` : ''}${RS.human2nd && String(c.kin||'Human')==='Human' ? '; as a human you get a second try if you miss' : ''}. About ${T.chance(c, L1, at)}%.`)}${diceBtn('gsr','Roll your saving roll',2,null,'doubles add and roll again')}${c.g.flags.blg?diceBtn('gsr','Use Better Lucky Than Good: roll on Luck instead (once)',2,'blg'):''}${st.voice&&hasItem(c,'marmalade')?diceBtn('gsr','Eat the marmalade first: it doubles your roll if you need it',2,'marm'):''}`; }
    case 'check': return `${L(esc(st.q)+` must beat ${st.over}`,'Doubles add and roll again.')}${diceBtn('gcheck','Roll two dice',2,null,'doubles add and roll again')}`;
    case 'roll': return st.sides ? `${L(esc(st.q))}${diceBtn('groll', st.sides===10 ? 'Randomize 1 to 10' : 'Randomize 1 to '+st.sides, 1, null, '', st.sides)}` : `${L(esc(st.q))}${diceBtn('groll', st.d==='daro'?'Two dice (doubles add and roll again)':esc(st.d.replace('1d6','One die').replace('2d6','Two dice').replace('3d6','Three dice')), st.d==='daro'?2:diceCount(st.d))}`;
    case 'wmfight': if(st.pend){ const m = book(c).WM[st.r]; return st.pend==='shog' ? `${L('Piccolo music', 'A third-level saving roll on Luck: are you a piccolo player, and so worth keeping alive?')}${diceBtn('gwmn', 'Third-level saving roll on Luck', 2)}` : st.pend==='dmg' ? `${L(esc(m.name), esc(m.note||'You cannot fight it: roll its damage.'))}${diceBtn('gwmn', 'Roll the hits it does to you', /2d6|3d6/.test(m.direct||m.auto)?((m.direct||m.auto).match(/(\d)d6/)||[0,1])[1]*1:1)}` : `${L(esc(m.name), 'Roll to see how many.')}${diceBtn('gwmn', st.pend==='count2' ? 'Roll again and add one' : 'One die for how many', 1)}`; }
    case 'wmfight': return `${L('Roll on the wandering monster table', 'Two dice from 2 to 12 pick the monster. The book page beside you shows the table.')}${diceBtn('gwmtbl', 'Two dice on the wandering monster table', 2, null, 'plus a die for how many, if the table says so')}`;
    case 'wm': return `${L('Roll for a wandering monster', `A ${st.on||6} means one appears.`)}${diceBtn('gwm', 'One die for a wandering monster', 1)}`;
    case 'custom': return customView(c, st);
    case 'sit': return st.monkey ? `${L('The Monkey ring: roll for your next situation', 'Three dice from 3 to 18. If you have already been there, your trip is over.')}${diceBtn('gsit', 'Three dice for your next situation', 3)}` : `${L('Roll three dice for your situation', 'Three dice from 3 to 18 send you to that number\'s A section.')}${diceBtn('gsit', 'Three dice for your situation', 3)}`;
    case 'cast': { const ks = castable(c).filter(k => !st.only || st.only.includes(k)), known = (c.spells||[]).filter(k => !ks.includes(k) && (!st.only || st.only.includes(k)));
      return `${L(esc(st.q||'Which spell do you cast?'), ks.length ? `Spells cost ${spellStat(c)==='WIZ'?'Wizardry':'Strength'}, shown on the button.` : (st.opts&&st.opts.length ? '' : 'You have no spell you can cast right now.'))}<div class="gopts">${ks.map(k=>`<button data-a="gcast" data-v="${k}"><span>${esc(SPELLS[k].n)}</span><b>${costLabel(c,k)}</b></button>`).join('')}${(st.opts||[]).map((o,i)=>(!o[2] || [].concat(o[2]).every(x=>test(c,x))) ? `<button data-a="gcast" data-v="opt${i}"><span>${esc(o[0])}</span></button>` : '').join('')}${st.else?`<button data-a="gcast" data-v="none"><span>${esc(st.noneLabel || (ks.length ? 'Something else' : 'No spell'))}</span></button>`:''}</div>${known.length?`<p class="hint">Not enough ${spellStat(c)==='WIZ'?'Wizardry':'Strength'}${heavyBlock(c)?' (a wizard holding a big weapon cannot cast)':''}${c.g.flags.noMagic?' or magic does not work here':''} for: ${known.map(k=>esc(SPELLS[k].n)).join(', ')}.</p>`:''}`; }
    case 'pushLuck': return `${L(esc(st.q), `Running total ${num(st.tot)} of ${st.limit}. Gems won: ${num(st.wins)}.`)}${diceBtn('gpush', esc(st.grab||'Grab'), 1)}<div class="acts"><button data-a="gpushstop">${esc(st.stopLabel||'Stop')}</button></div>`;
    case 'wraithDice': return `${L('The Wraith\'s game', `Round ${num(st.round)+1} of 3. You have won ${num(st.won)}, lost ${num(st.lost)}. Snake eyes takes your soul.`)}<div class="acts">${num(st.round)>=2 && num(st.won)>=2 ? '<button data-a="gwdquit">Take your freedom and stop</button>' : ''}</div>${diceBtn('gwdice', 'Guess 8 or more, and roll', 2, 'hi')}${diceBtn('gwdice', 'Guess 7 or less, and roll', 2, 'lo')}`;
    case 'num': return `${L(esc(st.q), st.hint?esc(st.hint):'')}<div class="acts"><input type="number" inputmode="numeric" id="gnum" min="${st.min||0}" max="${st.max||9999}" value="${st.def!=null?st.def:''}" style="max-width:9em"><button class="go big" data-a="gnum" data-v="">${esc(st.btn||'OK')}</button></div>${st.quick?`<div class="acts">${st.quick.map(v=>`<button data-a="gnum" data-v="${v}">${v}</button>`).join('')}</div>`:''}`;
    case 'pick': { const got = st.got||[]; return `${L(esc(st.q), `Pick ${(st.op==='swap'?2:(st.n||1))-got.length} more.`)}<div class="gopts">${ATTRS(c).map(k=>`<button data-a="gpick" data-v="${k}"${got.includes(k)?' disabled':''}><span>${k}</span><b>${num(c.at[k])}</b></button>`).join('')}</div>`; }
    case 'srmax': return `${L('Make the highest saving roll you can on '+(st.attr||'LK'), 'One roll of two dice: the app works out the highest level it reaches.')}${diceBtn('gsrmax','Roll your saving roll',2,null,'doubles add and roll again')}`;
    case 'climb': return `${L('Climb out of the well', st.lvl ? `Five level ${st.lvl} saving rolls on ${String(st.attr||'LK').includes('~') ? `your ${st.attr.split('~')[0].split('/').join(' or ')} talent if you have it, otherwise ${({ST:'Strength',LK:'Luck',DEX:'Dexterity'})[st.attr.split('~')[1]]||st.attr.split('~')[1]}` : ({ST:'Strength',LK:'Luck',DEX:'Dexterity'})[st.attr||'LK']||st.attr}; any miss and you fall.` : num(c.at.ST)>=20 ? 'Five first-level saving rolls on Luck; any miss and you fall.' : 'Your Strength is under 20: five second-level saving rolls on Luck; any miss and you fall.')}<div class="acts">${diceBtn('gclimb','Hold '+(num(st.n)+1)+' of 5: saving roll',2)}</div>`;
    case 'lasso': return `${L('Lasso the jewel: second-level saving roll on DEX', 'Each miss costs 1 Strength. You can stop and try something else.')}<div class="acts">${diceBtn('glasso','Throw the rope: roll your saving roll',2,'try')}<button data-a="glasso" data-v="quit">Give up</button></div>`;
    case 'ambush': return `${L('Strike each ape as it crawls out', 'Each blow must do 25 or more to kill it outright; if one survives, the rest pile in.')}<div class="acts">${diceBtn('gambush', `Strike the ${['first','second','third','next'][Math.min(3,(st.n||3)-(st.left==null?(st.n||3):st.left))]} ape`, yourDice(c))}</div>`;
    case 'coins': return `${L('Roll two dice on the coin chart', `You picked up ${num(c.g.flags.coins)}. If that is more than the chart number, one of them was poisoned.`)}${diceBtn('gcoins','Roll two dice on the coin chart',2)}`;
    case 'hh': { const ks = castable(c).filter(k=>SPELLS[k].atk); return `${L('Invisible: three chances to deal 75 hits with spells', `So far ${num(st.dmg)} hits from ${num(st.tries)} of 3 casts.`)}<div class="gopts">${ks.map(k=>`<button data-a="ghh" data-v="${k}"><span>${esc(SPELLS[k].n)}</span><b>${costLabel(c,k)}</b></button>`).join('')}<button data-a="ghh" data-v="none"><span>Stop</span></button></div>`; }
  }
  return '';
}
/* books that let you spend adventure points the moment you earn them (Agent of Death) */
function apPanel(c){
  const bk = book(c), R = T.R(c); if(!bk.apAnytime || !R.buy || !c.g || c.g.fight || c.g.over) return '';
  const ks = (R.attrs || ATTRS(c)).filter(k => c.at[k]!=null), costs = ks.map(k => T.buyCost(c, k)), cheap = Math.min(...costs);
  if(num(c.ap) < cheap) return '';
  return `<details class="gap"><summary>Spend adventure points (${num(c.ap)} AP)</summary><p class="hint">Raising an attribute by 1 costs 10 × its current value. The book says to spend them as soon as you get them.</p><div class="gopts">${ks.map((k,i) => { const lock = c.g.flags['lock'+k]; return `<button data-a="buyattr" data-v="${k}"${lock || num(c.ap) < costs[i] ? ' disabled' : ''}><span>${k} ${num(c.at[k])} → ${num(c.at[k])+1}</span><b>${lock ? 'locked' : costs[i]+' AP'}</b></button>`; }).join('')}</div></details>`;
}
function customView(c, st){
  const cu = c.g.cust, b = (a, t, cls) => `<button class="${cls||''}" data-a="gcust" data-v="${a}">${t}</button>`;
  switch(st.fn){
    case 'treasureRoom': return `<p class="gq">Gold everywhere. Each 10 gp you pick up risks a wandering monster.</p><p class="hint">Picked up so far: ${cu?cu.got:0} gp.</p><div class="acts">${diceBtn('gcust','Pick up 10 gp: one die for a wandering monster',1,'pick')}${b('stop','Stop and move on')}</div>`;
    case 'fountain': return `<p class="gq">Drink: three dice decide which ability changes, which way, and by how much.</p>${diceBtn('gcust','Drink from the fountain',3,'go')}`;
    case 'octopus': if(!cu) return ''; return `<div class="gfight"><p class="gfoe"><b>Giant octopus</b> · ${c.g.cust.hp} left · ${c.g.cust.arms} arms fighting</p><p class="hint">Each arm rolls one die; on the first round only it also gets its adds. You cannot deal more than 10 per arm fighting in one round.</p>${diceBtn('gcust','Fight a round', 2, 'fight', 'the app rolls the arms\' dice')}${diceBtn('gcust','Run for the exit: a saving roll on Luck',2,'run')}</div>`;
    case 'stampede': { const n = cu ? cu.n : 0; if(n===3) return `<p class="gq">${cu.miss===1?'Grazed by one buffalo: one die of hits.':'Trampled: three dice of hits.'}</p>${diceBtn('gcust', cu.miss===1?'One die of hits':'Three dice of hits', cu.miss===1?1:3, 'hits')}`; return `<p class="gq">Three saving rolls to dodge the herd.</p><p class="hint">Roll ${n+1} of 3${cu&&n?`: ${cu.miss} missed so far`:''}.</p>${diceBtn('gcust','Saving roll '+(n+1)+' of 3',2,'go')}`; }
    case 'buffalo': if(!cu) return ''; return `<div class="gfight"><p class="gfoe"><b>Buffalo herd</b> · ${c.g.cust.kills} killed</p><p class="hint">Each buffalo rolls 2 dice + 7. Beat it by 5 to kill it.</p>${diceBtn('gcust','Face the next buffalo',2,'fight','the app rolls the buffalo\'s dice')}<div class="acts">${c.g.cust.kills>=3?b('stop','Let the rest go by'):''}</div></div>`;
    case 'smoke': return `<p class="gq">Find your way out through the smoke.</p>${diceBtn('gcust','One die for how many turns it takes',1,'go')}`;
    case 'flip': if(c.g.flipK) return `<p class="gq">You bet your ${c.g.flipK==='gold'?'gold':esc(c.g.flipK)}. A 1, 2 or 3 wins.</p>${diceBtn('gcust','Flip the coin (one die)',1,'go')}`; return `<p class="gq">Pick what to flip for: win doubles it, losing drops it to 1.</p><div class="gopts">${['ST','IQ','LK','CON','DEX','CHR'].map(k=>`<button data-a="gcust" data-v="pickflip" data-w="${k}"><span>${k}</span><b>${num(c.at[k])}</b></button>`).join('')}<button data-a="gcust" data-v="pickflip" data-w="gold"><span>All your gold</span><b>${num(c.gold)}</b></button></div>`;
    case 'slot': return `<p class="gq">Put your ${esc(c.wpn.n||'weapon')} in the slot? Two dice decide what happens to a sword or dagger.</p>${diceBtn('gcust','Insert it: two dice decide',2,'go')}`;
    case 'vault': { const used = api.shared('bcVault'); return `<p class="gq">Pick one box, then you must leave.</p><div class="gbox">${Array.from({length:25},(_,i)=>`<button data-a="gcust" data-v="go" data-w="${i+1}"${used.includes(i+1)?' class="used" title="Opened by another hero"':''}>${i+1}</button>`).join('')}</div>`; }
    case 'el93': return `<div class="gfight"><p class="gfoe"><b>The creature</b> · CON ${cu?Math.max(0,cu.con):45} of 45 · ${cu?cu.misses:0} Luck roll${cu&&cu.misses===1?'':'s'} missed</p><p class="hint">It always attacks with monster rating ${cu&&cu.mr||115} and does you no hits: when you lose a round, you make a Luck roll at a tenth of its margin, and every miss means an IQ roll at the number of misses. You always add 10% of your roll as extra damage.</p>${cu&&cu.lk ? diceBtn('gcust', `L${cu.lk} saving roll on Luck`, 2, 'go') : cu&&cu.iq ? diceBtn('gcust', `L${cu.iq} saving roll on IQ`, 2, 'go') : diceBtn('gcust', cu&&cu.free || (!cu && c.g.flags.el93free) ? 'Attack from ambush: full damage' : 'Fight a round', yourDice(c), 'go', 'the app rolls its dice')}</div>`;
    case 'elWindlass': return `<div class="gfight"><p class="gfoe"><b>The windlass</b> · ${cu?cu.w:100} of 100 to go · round ${cu?cu.turn:0} of ${cu?cu.max:'?'} · orcs: ${cu?cu.orcs.filter(x=>x>0).join(', ')||'none':''}</p><p class="hint">Split your combat roll between the windlass and the orcs: only the part against the orcs defends you. A worker orc (MR 10) joins each round after the first.</p><div class="acts"><label>Percent of your roll into the windlass <input id="elw-pct" type="number" min="0" max="100" value="${cu&&cu.pct!=null?cu.pct:50}" style="max-width:5em"></label></div>${diceBtn('gcust','Fight a round',yourDice(c),'go','the rest of your roll goes against the orcs')}</div>`;
    case 'elStones': { const r = cu && cu.r; if(!r) return `<p class="gq">The demon-ape casts its fortune stones: three dice.</p>${diceBtn('gcust','Cast the stones (3 dice)',3,'go')}`; return `<p class="gq">The stones show ${r.join(', ')}.</p>${st.reroll && !cu.used ? `<div class="acts">${r.map((v,i)=>`<button data-a="gcust" data-v="re" data-w="${i}">Reroll the ${v}</button>`).join('')}</div>` : ''}<div class="acts">${b('read','Read the stones','go')}</div>`; }
    case 'aoKindred': { const pos = cu ? cu.pos : 0, left = cu ? cu.left : Math.max(1, String(c.name||'').replace(/[^A-Za-z]/g,'').length); return `<p class="gq">One die for each letter of your name (${left} left), counting down the kindred table on pages 183 and 184 of the Deluxe rules. Stop whenever you land on a kindred you would like to be.</p>${pos?`<p class="hint">You are on: <b>${esc(PMCHART[pos-1][0])}</b> (${PMK.map((k,i)=>`${k} ×${PMCHART[pos-1][1][i]}`).join(', ')}).</p>`:''}${left>0?diceBtn('gcust','Roll a die and count down',1,'go'):''}<div class="acts">${pos?b('stop',`Stop here: become ${esc(PMCHART[pos-1][0])}`,'go'):''}</div>`; }
    case 'elWrestle': return `<div class="gfight"><p class="gfoe"><b>Wrestling for the globe</b> · you ${cu?Math.max(0,cu.you):num(c.at.ST)} · the spy ${cu?Math.max(0,cu.him):20}</p><p class="hint">His Strength (20) and yours fight as monster ratings.</p>${diceBtn('gcust','Wrestle a round',2,'go','the app rolls both sides as monsters')}</div>`;
    case 'aoCubes': return `<p class="gq">Roll the cubes of fate: 2 dice against the dragon's 2 dice + 3. High total wins; a tie, throw again.</p>${diceBtn('gcust','Throw the cubes (2 dice)',2,'go','the app throws the dragon\'s dice')}${st.leave?`<div class="acts">${b('leave','Take your winnings and depart')}</div>`:''}`;
    case 'aoDarts': return `<p class="gq">Darts with Grim: 2 dice (doubles add and roll over) + your DEX against his 2 dice + 17. Stakes 100 gp a game. He quits after losing 3 in a row.</p>${cu?`<p class="hint">Won ${cu.won}, lost ${cu.lost}.</p>`:''}${diceBtn('gcust','Throw your darts (2 dice)',2,'go','the app throws Grim\'s')}<div class="acts">${b('quit','Stop playing and go to bed')}</div>`;
    case 'aoBuyWpn': return `<p class="gq">${st.bounce?'Write in the weapon you rolled':'Choose a weapon from the Deluxe rules'} and its normal price. It costs ${st.mult} times that.</p><div class="acts"><input id="aob-n" placeholder="Weapon" style="max-width:12em"><input id="aob-d" type="number" min="0" placeholder="Dice" style="max-width:5em"><input id="aob-a" type="number" placeholder="Adds" style="max-width:5em"><input id="aob-p" type="number" min="0" placeholder="Price (gp)" style="max-width:7em"></div><div class="acts">${b('buy','Buy it','go')}${b('skip','Buy nothing')}</div>`;
    case 'dN': return `<p class="gq">${esc(st.q || st.label || 'The poly-die')}</p><div class="acts"><button class="go big" data-a="gcust" data-v="go">${esc(st.label || `Roll 1 to ${st.sides}`)}</button></div>`;
    case 'akBuy': { const B = (cu && cu.b) || {}; const row = (k, nm, per, max) => `<div class="acts"><b style="min-width:9em">${nm}</b> ${per} gp a turn, from turn <input type="number" id="akb-${k}-f" min="1" value="1" style="max-width:4em"> for <input type="number" id="akb-${k}-n" min="1" max="${max}" value="1" style="max-width:4em"> turn(s)${k==='dd'?` on <select id="akb-dd-a">${['ST','IQ','LK','CON','DEX','CHR'].map(a=>`<option>${a}</option>`).join('')}</select>`:''} ${B[k]?'<span class="hint">bought</span>':`<button data-a="gcust" data-v="${k}">Buy</button>`}</div>`;
      return `<p class="gq">Arena magic, bought before you learn your foe. No refunds for turns you don't use.</p><p class="hint">You have ${num(c.gold)} gp.</p>${row('vb','Vorpal Blade',50,20)}${row('dd','Double Double',100,6)}${row('wh','Whammy',100,20)}
      <div class="acts"><b style="min-width:9em">Poor Baby</b> heals up to 10 CON the first time you are hurt: 1000 gp ${B.pb?'<span class="hint">bought</span>':'<button data-a="gcust" data-v="pb">Buy</button>'}</div>
      <div class="acts"><b style="min-width:9em">Zappathingum</b> triples one weapon for the fight: 1000 gp ${B.za?'<span class="hint">bought</span>':'<button data-a="gcust" data-v="za">Buy</button>'}</div>
      <div class="acts"><b style="min-width:9em">Zapparmor</b> triples your armor for the fight: 1000 gp ${B.zp?'<span class="hint">bought</span>':'<button data-a="gcust" data-v="zp">Buy</button>'}</div>
      <div class="acts"><button class="go big" data-a="gcust" data-v="done">Done: meet your foe</button></div>`; }
    case 'akMagic': { const NM = book(c).SPELLCODES || {}; if(!cu || !cu.code) return `<p class="gq">Which spell do you cast? Only spells you know and can afford.</p><div class="acts" style="flex-wrap:wrap">${Object.keys(NM).map(k=>`<button data-a="gcust" data-v="code" data-w="${k}">${esc(NM[k])}</button>`).join('')}</div><div class="acts"><button data-a="gcust" data-v="none">No magic after all</button></div>`;
      const res = akMatrix(c, st.row || c.g.flags.akRow, cu.code), rng = /^1-\d$/.test(res);
      return `<p class="gq">${esc(NM[cu.code])}</p><div class="acts"><label>Level <input type="number" id="akm-l" min="1" value="1" style="max-width:4em"></label><label>Cost from your rulebook (${spellStat(c)}) <input type="number" id="akm-c" min="0" value="" style="max-width:5em"></label></div>${rng ? diceBtn('gcust', 'Cast it: Khara Khang\'s die decides', 1, 'cast') : '<div class="acts"><button class="go big" data-a="gcust" data-v="cast">Cast it</button></div>'}<div class="acts"><button data-a="gcust" data-v="back">Another spell</button></div>`; }
    case 'cotSlot': return `<p class="gq">The one-armed bandit. A straight pays half again your bet, a pair doubles it, a triple pays four times. Money only, and no adventure points.</p><p class="hint">You have ${num(c.gold)} gp. Won or lost tonight: ${sg(num(c.g.flags.gamb))} gp.</p><div class="acts"><label>Bet <input type="number" id="gbet" min="1" max="${num(c.gold)}" value="${Math.min(10, Math.max(1,num(c.gold)))}" style="max-width:7em"></label></div>${num(c.gold)>0?diceBtn('gcust','Pull the handle: three dice',3,'pull'):''}<div class="acts">${b('stop','Leave the machine')}</div>`;
    case 'cotPoker': { if(!cu || !cu.n) return `<p class="gq">How many other players at the table (up to six)?</p><div class="acts">${[1,2,3,4,5,6].map(n=>`<button data-a="gcust" data-v="players" data-w="${n}">${n}</button>`).join('')}${b('stop','Leave the game')}</div>`;
      if(!cu.hands || cu.shown) return `<p class="gq">Poker with ${cu.n} other player${cu.n>1?'s':''}. Everyone matches your bet; the best hand takes the pot.</p><p class="hint">You have ${num(c.gold)} gp. Won or lost tonight: ${sg(num(c.g.flags.gamb))} gp.</p><div class="acts">${num(c.gold)>0?b('deal','Deal the cards','go'):''}${b('stop','Leave the game')}</div>`;
      return `<p class="gq">Your hand: <b>${esc(cardTxt(cu.hands[0]))}</b> (${pokerRank(cu.hands[0]).name}).</p><p class="hint">You have ${num(c.gold)} gp. If you win you take the pot: ${cu.n} times your bet.</p><div class="acts"><label>Bet <input type="number" id="gbet" min="1" max="${num(c.gold)}" value="${Math.min(10, Math.max(1,num(c.gold)))}" style="max-width:7em"></label>${b('bet','Bet and show the hands','go')}</div>`; }
    case 'cotWrestle': { const y = cu ? cu.you : Math.floor(num(c.at.CON)/2), h = cu ? cu.him : (st.him||20); return `<p class="gq">Arm-wrestling ${esc(st.name||'d\'Icsta')}: ${(st.dice||2)===1?'one die':'two dice'} plus your adds against the same plus his ${st.adds||31}${st.spite?'; every six knocks a point off the other side':''}. Hits come off endurance, not CON.</p><p class="hint">Your endurance ${y} (half your CON), his ${h}.</p>${diceBtn('gcust','Strain: a round of arm-wrestling',st.dice||2,'go','the app rolls his dice')}`; }
    case 'climb': return `<p class="gq">Climb out: Dexterity + Luck + 2 dice must beat 30.</p>${diceBtn('gcust','Try to climb: two dice, doubles add and roll again',2,'go')}`;
  }
  return '';
}
function carrying(c){
  const g = c.g, w = c.wpn||{}, KIT = {torch:'Torch', lantern:'Lantern', rope:'Rope', deluxe:'Deluxe staff'};
  const row = (k, v) => v ? `<div class="crow"><span class="ck">${k}</span><span class="cv">${v}</span></div>` : '';
  const kit = (c.kit||[]).map(k => esc(KIT[k]||k)).join(', ') + (g.items.some(i=>i.id==='kit') ? ((c.kit||[]).length?', ':'')+'Exploring kit' : '');
  const lasting = (c.inv||[]).map(esc).join(', ');
  const finds = g.items.filter(i=>i.id!=='kit');
  const money = [num(c.gold)+' gp', num(c.silver)?c.silver+' sp':'', num(c.copper)?c.copper+' cp':''].filter(Boolean).join(' · ');
  return `<div class="carry"><h3>Carrying</h3>
    ${row('Weapon', `${esc(w.n||'Bare hands')} <small>${num(w.d)||1} dice${num(w.a)?' '+sg(num(w.a)):''}${w.magic?' · enchanted':''}</small>`)}
    ${row('Armor', `${esc((c.arm&&c.arm.n)||'None')}${num(c.arm&&c.arm.h)?` <small>takes ${c.arm.h}</small>`:''}${c.sh&&num(c.sh.h)?` · ${esc(c.sh.n)} <small>takes ${c.sh.h}</small>`:''}`)}
    ${row('Supplies', kit)}
    ${row('Spells', (c.spells||[]).map(k=>SPELLS[k]?esc(SPELLS[k].n):'').filter(Boolean).join(', '))}
    ${row('Lasting', lasting)}
    ${row('Money', money)}
    ${finds.length?`<div class="crow"><span class="ck">Found</span><ul class="items">${finds.map(i=>`<li><span>${esc(i.name)}${i.value?` · ${i.value} gp`:''}${i.uses>1?` · ${i.uses} left`:''}</span>${i.weapon?`<button data-a="gwield" data-v="${esc(i.id)}">Wield</button>`:''}${i.use?`<button data-a="guse" data-v="${esc(i.id)}">${i.use==='wear'||i.use==='hat'?(i.worn||(i.use==='hat'&&c.g.flags.madhat)?'Take off':'Wear'):'Use'}</button>`:''}</li>`).join('')}</ul></div>`:''}
  </div>`;
}
function places(M, bk){
  /* work out places fresh from every step the hero has taken: a numbered room and what you do inside it is one place;
     a section reached only by a non-directional choice belongs to the place you were in */
  const S = (bk && bk.S) || {}, secs = Object.keys(M.n), par = {}, D = {};
  /* directions come from the book's own exit labels, so an old map is read the same way as a new one */
  const leadsTo = (st, b) => { let f = false; const v = x => { if(f || !x || typeof x!=='object') return; if(Array.isArray(x)) return x.forEach(v); if(x.t==='goto' && x.to===b){ f = true; return; } if(x.t==='choose' || x.t==='go') return; for(const k in x) v(x[k]); }; v(st); return f; };
  const goDir = (a, b) => { let d = null; const w = x => { if(d!==null || !x || typeof x!=='object') return; if(Array.isArray(x)) return x.forEach(w); if(x.t==='go'){ const o = x.o.find(y => y[1]===b); if(o){ d = dirOf(o[0]); return; } } if(x.t==='choose'){ const o = x.o.find(y => Array.isArray(y[1]) && leadsTo(y[1], b)); if(o){ const dd = dirOf(o[0]); if(dd){ d = dd; return; } } } for(const k in x) if(k!=='o') w(x[k]); }; if(S[a]){ w(S[a].s); if(d===null && S[a].rx){ const o = S[a].rx.find(y => y[1]===b); if(o) d = dirOf(o[0]); } } return d; };
  for(const k of Object.keys(M.e)){ const [a,b] = k.split('>'); const d = goDir(a, b); if(d) D[k] = d; else if(d===null && M.d && M.d[k] && !S[a]) D[k] = M.d[k]; }
  const find = x => { while(par[x] && par[x]!==x){ par[x] = par[par[x]] || par[x]; x = par[x]; } return x; };
  const join = (a, b) => { const ra = find(a), rb = find(b); if(ra!==rb) par[ra] = rb; };
  for(const s of secs){ par[s] = par[s] || s; if(S[s] && S[s].r!=null){ par['r'+S[s].r] = par['r'+S[s].r] || 'r'+S[s].r; join(s, 'r'+S[s].r); } }
  /* two sections that describe the same spot (reached from different sides) are one place */
  for(const s of secs){ const sm = S[s] && S[s].same; if(sm && M.n[sm]){ par[sm] = par[sm] || sm; join(s, sm); } }
  const dirIn = {}; for(const k of Object.keys(M.e)){ if(D[k]) dirIn[k.split('>')[1]] = 1; }
  /* a section reached from more than one place in the book is a place of its own, never folded into whichever one you came from */
  const inN = bk && bk.S ? (bk._inN = bk._inN || (() => { const n = {}; const v = (a, x) => { if(!x || typeof x!=='object') return; if(Array.isArray(x)) return x.forEach(y => v(a, y)); if(x.t==='goto' && x.to!==a){ (n[x.to] = n[x.to] || new Set()).add(a); } if(x.t==='go') for(const o of x.o) if(o[1]!==a) (n[o[1]] = n[o[1]] || new Set()).add(a); for(const k in x) v(a, x[k]); }; for(const a in S){ v(a, S[a].s); if(S[a].rx) for(const o of S[a].rx) (n[o[1]] = n[o[1]] || new Set()).add(a); } const r = {}; for(const k in n) r[k] = n[k].size; return r; })()) : {};
  const anchor = s => s==='start' || !S[s] || S[s].r!=null || S[s].exitPage || S[s].sit || (S[s].r==null && !S[s].pass && num(inN[s]) > 1 && !Object.values(S).some(x => x.r!=null));
  for(const k of Object.keys(M.e)){ const [f,t] = k.split('>'); if(D[k] || !M.n[f] || !M.n[t] || anchor(t) || dirIn[t] || (S[f] && S[f].exitPage)) continue; join(t, f); }
  const P = {}, lab = id => id==='start' ? 'Start' : bk && bk.sectionLabel ? bk.sectionLabel(id) : id;
  const pOf = {}; for(const s of secs){ const p = find(s); pOf[s] = p; const n = M.n[s];
    const q = P[p] = P[p] || {id:p, secs:[], notes:[], o:9999, room: /^r\d+$/.test(p) ? p.slice(1) : null};
    q.secs.push(s); q.o = Math.min(q.o, num(n.o||999)); for(const x of n.notes) if(!q.notes.includes(x)) q.notes.push(x); }
  for(const q of Object.values(P)){ q.first = q.secs.slice().sort((a,b)=>num(M.n[a].o)-num(M.n[b].o))[0]; q.label = q.room ? 'Room '+q.room : lab(q.first); }
  const E = {}, PD = {}; for(const k of Object.keys(M.e)){ const [f,t] = k.split('>'); if(!pOf[f]||!pOf[t]||pOf[f]===pOf[t]) continue; const pk = pOf[f]+'>'+pOf[t]; E[pk] = 1; if(D[k] && !PD[pk]) PD[pk] = D[k]; }
  return {P, E, D:PD, pOf};
}
/* the choices the book offers in a section that this hero could take, each with every section it can lead to */
function choicesAt(c, bk, sec){ const r = []; const tg = st => { const t = []; const v = x => { if(!x || typeof x!=='object') return; if(Array.isArray(x)) return x.forEach(v); if(x.t==='goto') t.push(x.to); if(x.t==='choose' || x.t==='go' || x.t==='cast') return; for(const k in x) v(x[k]); }; v(st); return t; };
    const w = x => { if(!x || typeof x!=='object') return; if(Array.isArray(x)) return x.forEach(w);
      const can = o => !o[2] || [].concat(o[2]).every(z => { try { return (bk.sys==='sor'||bk.sys==='ff') && window.__sorTest ? window.__sorTest(c, z) : test(c, z); } catch(e){ return true; } });
      if(x.t==='choose') for(const o of x.o) if(can(o)) r.push([o[0], tg(o[1])]);
      if(x.t==='go') for(const o of x.o) if(can(o)) r.push([o[0], [o[1]]]);
      if(x.t==='cast') for(const o of (x.opts||[])) r.push([o[0], tg(o[1])]);
      if(x.t==='choose' || x.t==='go' || x.t==='cast') return; for(const k in x) w(x[k]); };
    if(bk.S[sec]){ w(bk.S[sec].s); for(const o of (bk.S[sec].rx||[])) r.push([o[0], [o[1]]]); } return r; }
function planSvg(c, key, R){
  /* a floor plan drawn by hand from the book: every room and corridor where it really is */
  const M = (c.maps||{})[key], bk = B()[key], P = R.pk;
  const lab = id => id==='start' ? 'Start' : bk.sectionLabel ? bk.sectionLabel(id) : id;
  const seen = {}; for(const sc of Object.keys(M.n)){ const k = R.p[sc]; if(!k) continue; const v = seen[k] = seen[k] || {secs:[], notes:[]}; v.secs.push(sc); for(const n of M.n[sc].notes) if(!v.notes.includes(n)) v.notes.push(n); }
  const ks = Object.keys(seen); if(ks.length < 2) return '';
  const curK = c.g && c.g.sec ? R.p[c.g.sec] : null;
  /* ways you have actually gone, between places */
  const went = {}; for(const e of Object.keys(M.e)){ const [f,t] = e.split('>'), a = R.p[f], b2 = R.p[t]; if(a && b2 && a!==b2) went[[a,b2].sort().join('|')] = 1; }
  let P2 = P;
  /* a long journey: close up the empty stretches between the places you have reached, keeping their order */
  if(R.squeeze){ const sq = i => { const v = [...new Set(ks.map(k => P[k][i]))].sort((a,b)=>a-b), m = {}; let at = 0; v.forEach((x, j) => { if(j) at += Math.min(x - v[j-1], R.squeeze); m[x] = at; }); return m; }; const mx0 = sq(0), my0 = sq(1); P2 = {}; for(const k of Object.keys(P)) P2[k] = seen[k] ? [mx0[P[k][0]], my0[P[k][1]]] : P[k]; }
  const C = R.cell || 78, xs = ks.map(k=>P2[k][0]), ys = ks.map(k=>P2[k][1]);
  /* doors you have seen but not gone through: a short line toward the place, which stays hidden */
  const stubs = []; for(const [a,b2,t] of R.links){ if(t!=='w') continue; const A1 = seen[a], B1 = seen[b2]; if(A1 && !B1) stubs.push([a,b2]); else if(B1 && !A1) stubs.push([b2,a]); }
  const mx = Math.min(...xs) - .8, my = Math.min(...ys) - .8, Mx = Math.max(...xs) + .8, My = Math.max(...ys) + .9;
  const X = k => (P2[k][0]-mx)*C, Y = k => (P2[k][1]-my)*C + 10, w = Math.max((Mx-mx)*C, 160), h = (My-my)*C + 20;
  const walks = R.links.filter(([a,b2,t]) => t==='w' && seen[a] && seen[b2] && went[[a,b2].sort().join('|')]).map(([a,b2]) => `<line x1="${X(a)}" y1="${Y(a)}" x2="${X(b2)}" y2="${Y(b2)}"/>`).join('');
  const st = stubs.map(([a,b2]) => { const dx = P[b2][0]-P[a][0], dy = P[b2][1]-P[a][1], l = Math.hypot(dx,dy)||1, ux = dx/l, uy = dy/l, x = X(a), y = Y(a); return `<g class="stub"><title>A way you have not taken</title><line x1="${x+ux*16}" y1="${y+uy*16}" x2="${x+ux*30}" y2="${y+uy*30}"/><text x="${x+ux*38}" y="${y+uy*38+4}">?</text></g>`; }).join('');
  const jumped = {}; for(const [a,b2,t] of R.links){ if(t!=='j' || !went[[a,b2].sort().join('|')]) continue; (jumped[a]=jumped[a]||[]).push(b2); (jumped[b2]=jumped[b2]||[]).push(a); }
  const nodes = ks.map(k => { const v = seen[k], x = X(k), y = Y(k), kind = R.kind[k], name = R.names[k], isCur = k===curK;
    const state = isCur ? 'cur' : v.notes.includes('died here') ? 'dng' : v.notes.filter(n=>n!=='got out from here').length ? 'evt' : '';
    const opts = []; const seenL = new Set(); for(const sc of v.secs) for(const [l, tg] of choicesAt(c, bk, sc)){ if(seenL.has(l)) continue; seenL.add(l); const tk = [...new Set(tg.map(z=>R.p[z]).filter(Boolean))].filter(z=>z!==k); if(tk.length && !tk.some(z=>seen[z])) opts.push(l); }
    const info = `<b>${esc(name)}</b> <span class="hint">(section${v.secs.length>1?'s':''} ${[...new Set(v.secs.map(lab))].map(esc).join(', ')})</span>${v.notes.length?`<br>Here: ${v.notes.map(esc).join(' · ')}`:''}${jumped[k]?`<br>Linked by magic or a blackout with: ${jumped[k].filter(z=>seen[z]).map(z=>esc(R.names[z])).join(', ')}`:''}${opts.length?`<br><span class="gnew">Not tried yet:</span> ${opts.map(esc).join(' · ')}`:''}`;
    const tip = `<title>${esc(name)}</title>`, sl = R.sn && R.sn[k], nm = sl ? `<text class="plab" x="${x}" y="${y+(kind==='hall'?19:31)}">${esc(sl)}</text>` : '';
    const ring = jumped[k] ? `<circle class="jring" cx="${x}" cy="${y}" r="${kind==='hall'?11:21}"/>` : '';
    if(kind==='hall') return `<g class="mn path ${state}" data-info="${esc(info)}"><circle class="hit" cx="${x}" cy="${y}" r="20"/>${tip}${ring}<circle cx="${x}" cy="${y}" r="${isCur?8:6}"/>${nm}</g>`;
    return `<g class="mn room ${state}${kind==='away'?' away':''}" data-info="${esc(info)}"><circle class="hit" cx="${x}" cy="${y}" r="20"/>${tip}${ring}<rect x="${x-15}" y="${y-15}" width="30" height="30" rx="2"/>${nm}</g>`; }).join('');
  return `<div class="gmapsvg plan"${curK&&seen[curK]?` data-cx="${X(curK)}" data-cy="${Y(curK)}"`:''}><svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Floor plan of the places you have found">${R.arena ? '' : `<g class="compass"><line x1="${w-14}" y1="22" x2="${w-14}" y2="8"/><path d="M${w-18} 12 L${w-14} 5 L${w-10} 12 Z"/><text x="${w-26}" y="15">N</text></g>`}<g class="ml">${walks}</g>${R.arena ? '' : st}${nodes}</svg></div>${R.land ? `<p class="hint gmapkey">A map of the land, drawn from the book: each box is a place on your journey, where it lies on the way. Lines are the ways you have travelled. <b>?</b> is a way on you have seen but not taken. Tap a place to see what happened there. Red is where you are.</p>` : R.arena ? `<p class="hint gmapkey">The Arena: the gates in the middle, the foes you can be drawn against below them, and how each fight ended above. Wizards, beasts and monsters are drawn in two steps, so they hang from their own group. Lines are the draws you have made; a dashed ring marks a jump from one fight straight into another. Tap a place to see what happened there. Red is where you are.</p>` : `<p class="hint gmapkey">The floor plan, drawn from the book: squares are rooms, dots are corridors, each where it really is. Lines are the ways you have gone. <b>?</b> is a way out you have seen but not taken. A dashed ring marks a place you reached or left by magic or a blackout. Tap a place to see what happened there. Red is where you are.</p>`}<div class="gmapinfo hint">${R.arena || R.land ? 'Tap a place on the map to see what happened there.' : 'Tap a room or corridor on the plan to see what happened there and what you haven\'t tried.'}</div>`;
}
function routeSvg(c, key, R){
  /* books that never say which way is north: a route map. Every place in the book has one fixed spot, laid out from the start downward,
     and you see the places you have reached and the ways you went between them */
  const M = (c.maps||{})[key], bk = B()[key]; const at = {}, place = s => { const p = R.p[s]; return p ? p[0]+','+p[1] : null; };
  for(const s of Object.keys(M.n)){ const k = place(s); if(!k) continue; const a = at[k] = at[k] || {k, x:R.p[s][0], y:R.p[s][1], secs:[], notes:[]}; a.secs.push(s); for(const n of M.n[s].notes) if(!a.notes.includes(n)) a.notes.push(n); }
  const L = Object.values(at); if(L.length < 2) return '';
  const curK = c.g && c.g.sec ? place(c.g.sec) : null;
  const lab = id => id==='start' ? 'Start' : bk.sectionLabel ? bk.sectionLabel(id) : id;
  /* every place is named after the section that heads it in the book, whichever part of it you reached */
  const headAt = R._head = R._head || (() => { const m = {}; for(const h in R.n){ const q = R.p[h]; if(q) m[q[0]+','+q[1]] = h; } return m; })();
  const head = a => headAt[a.k] || a.secs.find(s => R.n[s]!==undefined) || a.secs.slice().sort((x,y)=>num(M.n[x].o)-num(M.n[y].o))[0];
  const ed = {}; for(const k of Object.keys(M.e)){ const [f,t] = k.split('>'), a = place(f), b = place(t); if(a && b && a!==b) ed[a+'|'+b] = 1; }
  /* close up the empty stretches between the places you have reached, keeping their order, so the map stays compact */
  const squeeze = (key, gap) => { const v = [...new Set(L.map(a => a[key]))].sort((p,q)=>p-q), m = {}; let at2 = 0; v.forEach((x, i) => { if(i) at2 += Math.min(x - v[i-1], gap); m[x] = at2; }); for(const a of L) a[key] = m[a[key]]; };
  if(!R.nm || !Object.keys(R.nm).length){ squeeze('x', 64); squeeze('y', 46); }
  const xs = L.map(a=>a.x), ys = L.map(a=>a.y), mx = Math.min(...xs) - 34, my = Math.min(...ys) - 20, w = Math.max(...xs) - mx + 34, h = Math.max(...ys) - my + 20;
  const X = a => a.x - mx, Y = a => a.y - my;
  for(const a of L){ const h = head(a), t = (R.nm && R.nm[h]) || (h==='start' ? 'Start' : lab(h)); a.hw = Math.max(40, t.length*6.3+16)/2 + 1; }
  const lines = Object.keys(ed).map(k => { const [a,b] = k.split('|').map(z => at[z]); const x1 = X(a), y1 = Y(a), x2 = X(b), y2 = Y(b);
    const dx = x2-x1, dy = y2-y1, len = Math.hypot(dx, dy) || 1;
    /* every link bends a little to its right, so a way there and a way back show as two lines */
    const cx = (x1+x2)/2 - dy/len*10, cy = (y1+y2)/2 + dx/len*10;
    /* stop the line at the edge of the box so the arrowhead shows */
    const hw = b.hw || 21, ux = x2-cx, uy = y2-cy, k2 = Math.min(ux ? hw/Math.abs(ux) : 9, uy ? 12/Math.abs(uy) : 9, .9), ex = x2 - ux*k2, ey = y2 - uy*k2;
    return `<path d="M${x1} ${y1} Q${cx} ${cy} ${ex.toFixed(1)} ${ey.toFixed(1)}" marker-end="url(#rarr)"/>`; }).join('');
  /* the choices at each place that you have not tried yet: their own words only, never what is behind them */
  const optsOf = sec => choicesAt(c, bk, sec);
  for(const a of L){ const seen = new Set(), out = [];
    for(const s of a.secs) for(const [l, t] of optsOf(s)){ if(seen.has(l)) continue; seen.add(l); const ks = [...new Set(t.map(place).filter(Boolean))].filter(k => k!==a.k); if(!ks.length) continue;
      /* tried once any of its outcomes was reached from here; nothing new to find once every outcome is known */
      if(ks.some(k => ed[a.k+'|'+k]) || ks.every(k => at[k])) continue; out.push(l); }
    a.untried = out; }
  let cur = null;
  const nodes = L.map(a => { const s = head(a), name = R.n[s] || '', x = X(a), y = Y(a), isCur = a.k===curK; if(isCur) cur = [x,y];
    const state = isCur ? 'cur' : a.notes.includes('died here') ? 'dng' : a.notes.filter(n=>n!=='got out from here').length ? 'evt' : '';
    const tip = `<title>${esc(lab(s))}${name?': '+esc(name):''}${a.notes.length?' ('+a.notes.map(esc).join(', ')+')':''}</title>`;
    const code = s==='start' ? 'Start' : lab(s), txt = (R.nm && R.nm[s]) || code, bw = Math.max(40, txt.length*6.3+16);
    const info = `<b>${esc(txt)}</b> <span class="hint">(${s==='start'?'the start':'section '+esc(code)})</span>${name?`<br><i>${esc(name)}</i>`:''}${a.secs.length>1?` <span class="hint">(you were also at ${a.secs.filter(x=>x!==s).map(x=>esc(lab(x))).filter((v,i,arr)=>arr.indexOf(v)===i && v!==code).join(', ')||'other parts of it'})</span>`:''}${a.notes.length?`<br>Here: ${a.notes.map(esc).join(' · ')}`:''}${a.untried.length?`<br><span class="gnew">Not tried yet:</span> ${a.untried.map(esc).join(' · ')}`:'<br><span class="hint">Every way from here has been tried.</span>'}`;
    const badge = a.untried.length ? `<g class="mnew"><circle cx="${x+bw/2-1}" cy="${y-11}" r="7"/><text x="${x+bw/2-1}" y="${y-7.5}">${a.untried.length}</text></g>` : '';
    return `<g class="mn room ${state}" data-info="${esc(info)}" tabindex="0"><circle class="hit" cx="${x}" cy="${y}" r="20"/>${tip}<rect x="${x-bw/2}" y="${y-11}" width="${bw}" height="22" rx="3"/><text x="${x}" y="${y+4.5}">${esc(txt)}</text>${badge}</g>`; }).join('');
  return `<div class="gmapsvg route"${cur?` data-cx="${cur[0]}" data-cy="${cur[1]}"`:''}><svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Route map of the places you have reached"><defs><marker id="rarr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z"/></marker></defs><g class="rl">${lines}</g>${nodes}</svg></div><p class="hint gmapkey">Each box is a section of the book where you chose where to go next. It keeps its spot as the map grows. A green number counts the ways from there you haven't tried. Tap a box to see what happened there. Red is where you are.</p><div class="gmapinfo hint">Tap a box on the map to see what happened there and what you haven't tried.</div>`;
}
/* small ink marks beside a place: crossed swords for a fight won, a chest for a find, a drop of blood for a close call, a cross where a hero died */
function mapMarks(M, R){ const at = {}; for(const [sec, n] of Object.entries(M.n)){ const p = R.loc[sec]; if(!p || !n.k) continue; const key = p[0]+','+p[1]; const a = at[key] = at[key] || {x:p[0], y:p[1], k:{}}; Object.assign(a.k, n.k); }
  const ICON = {
    fight:(x,y) => `<g class="mk"><title>A fight won here</title><path d="M${x-5},${y+5} L${x+5},${y-5} M${x+5},${y+5} L${x-5},${y-5}" stroke="#2c2117" stroke-width="1.8" stroke-linecap="round"/><path d="M${x-6},${y+2} L${x-2},${y+6} M${x+6},${y+2} L${x+2},${y+6}" stroke="#2c2117" stroke-width="1.6" stroke-linecap="round"/></g>`,
    find:(x,y) => `<g class="mk"><title>Something found here</title><rect x="${x-5.5}" y="${y-3}" width="11" height="7.5" rx="1" fill="#d9b25a" stroke="#2c2117" stroke-width="1.2"/><path d="M${x-5.5},${y-3} Q${x},${y-8} ${x+5.5},${y-3}" fill="#c99a3e" stroke="#2c2117" stroke-width="1.2"/><line x1="${x}" y1="${y-1}" x2="${x}" y2="${y+1.5}" stroke="#2c2117" stroke-width="1.2"/></g>`,
    near:(x,y) => `<g class="mk"><title>A close call here</title><path d="M${x},${y-6} C${x+4},${y-1} ${x+4.5},${y+4} ${x},${y+5} C${x-4.5},${y+4} ${x-4},${y-1} ${x},${y-6} Z" fill="#8f2a1c" stroke="#2c2117" stroke-width="1"/></g>`,
    dead:(x,y) => `<g class="mk"><title>A hero died here</title><path d="M${x},${y-7} L${x},${y+6} M${x-4.5},${y-3} L${x+4.5},${y-3}" stroke="#8f2a1c" stroke-width="2.4" stroke-linecap="round"/></g>`};
  let out = ''; for(const a of Object.values(at)){ const ks = ['dead','near','fight','find'].filter(k => a.k[k]); let i = 0; for(const k of ks){ const x = a.x - (ks.length-1)*7.5 + i*15, y = a.y - 19; out += `<g transform="translate(0,0)"><circle cx="${x}" cy="${y}" r="7.5" fill="#f1e6c9" opacity=".85"/>${ICON[k](x, y)}</g>`; i++; } }
  return out ? `<g class="lm-marks">${out}</g>` : ''; }
function landSvg(c, key, R){
  /* a drawn map of the land: trails, forks and landmarks appear once you have been there */
  const M = (c.maps||{})[key], been = new Set(Object.keys(M.n)); if(c.g && c.g.sec) been.add(c.g.sec);
  if(been.size < 1) return '';
  const any = a => (a||[]).some(s => been.has(s));
  let body = '';
  const shown = {};
  const took = it => (it.e||[]).some(e => M.e && M.e[e]);
  for(const it of R.items) if(it.k === 't') shown[it.id] = (it.s.length ? any(it.s) : (any(it.a) && any(it.b))) || took(it) || any(it.a) || (it.b.length && any(it.b));
  for(const it of R.items){
    if(it.k === 'g'){ if(!shown[it.of]) body += it.m; continue; }
    if(it.k === 'j'){ if((it.e||[]).some(e => M.e && M.e[e])) body += it.m; continue; }
    if(it.k === 't'){
      const walked = (it.s.length ? any(it.s) : (any(it.a) && any(it.b))) || took(it);
      if(walked) body += it.m;
      else if(it.m.startsWith('<text')){ if(any(it.a) || (it.b.length && any(it.b))) body += it.m; }
      else if(it.ma){ if(any(it.a)) body += it.ma; else if(it.b.length && any(it.b)) body += it.mb; }
      else if(any(it.a)) body += it.m.replace('class="', 'pathLength="100" style="stroke-dasharray:4 3 4 3 4 200" class="lm-not ');
      else if(it.b.length && any(it.b)) body += (it.r || it.m).replace('class="', 'pathLength="100" style="stroke-dasharray:4 3 4 3 4 200" class="lm-not ');
    } else if(any(it.s)) body += it.m;
  }
  body += mapMarks(M, R);
  const at = c.g && (R.loc[c.g.sec] || (c.g.stack||[]).map(x => R.loc[x && (x.sec||x.to||x)]).find(Boolean) || R.loc[c.g.prev]);
  const ks = Object.keys(M.n).filter(k => R.loc[k]), focus = at || (ks.length ? R.loc[ks[ks.length-1]] : null);
  const me = at ? `<g class="lm-me"><circle cx="${at[0]}" cy="${at[1]}" r="13"/><circle cx="${at[0]}" cy="${at[1]}" r="4.5" class="dot"/></g>` : '';
  const B0 = R.base;
  return `<div class="gmapsvg land"${focus?` data-cx="${focus[0]}" data-cy="${focus[1]}"`:''}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${R.W} ${R.H}" width="${R.W}" height="${R.H}" role="img" aria-label="Your map of the land, with the trails and places you have reached">${B0.head}${B0.bg}<g class="lm-trees">${B0.trees}</g>${body}${me}${B0.top}</svg></div><p class="hint gmapkey">Your map. Trails you have walked are drawn in full; a short broken line is a way you saw but did not take. An arrow is a way you walked into or out of a plan beside the map; a dotted line is a jump, when you were carried, fell or were taken somewhere by magic. The red ring is where you are now. Beside a place: crossed swords for a fight won, a chest for something found, a drop of blood for a close call, a red cross where a hero died.</p>`;
}
function mapSvg(c, key){
  const M = (c.maps||{})[key]; if(!M) return ''; const bk = B()[key]; if(!bk) return '';
  { const R = (typeof window!=='undefined' && window.BOOKMAPS || {})[key]; if(R && R.land) return landSvg(c, key, R); if(R && R.route) return routeSvg(c, key, R); if(R && R.plan) return planSvg(c, key, R); }
  const {P, E, D, pOf} = places(M, bk);
  const skip = q => { const s = bk.S[q.first]; return !!(s && s.exitPage); };
  const ids = Object.keys(P).filter(p => !skip(P[p])); if(ids.length < 2) return '';
  const cur = c.g && c.g.sec ? pOf[c.g.sec] : null;
  const ord = ids.slice().sort((a,b)=>P[a].o-P[b].o);
  const V = {N:[0,-1], S:[0,1], E:[1,0], W:[-1,0], NE:[1,-1], NW:[-1,-1], SE:[1,1], SW:[-1,1]}, OPP = {N:'S', S:'N', E:'W', W:'E', NE:'SW', SW:'NE', NW:'SE', SE:'NW'};
  /* only walked directions shape the map */
  const nb = {}, links = [];
  for(const k of Object.keys(E)){ const [a,b2] = k.split('>'), d = D[k]; if(!d || !P[a] || !P[b2] || skip(P[a]) || skip(P[b2])) continue;
    (nb[a]=nb[a]||[]).push([b2, d]); (nb[b2]=nb[b2]||[]).push([a, OPP[d]]); links.push([a,b2]); }
  const pos = {}, used = {}, K = (x,y) => x+','+y;
  const put = (s, x, y) => { pos[s] = [x,y]; used[K(x,y)] = s; };
  const along = (x, y, d) => { const v = V[d]; for(let k=1;k<8;k++){ const nx = x+v[0]*k, ny = y+v[1]*k; if(!used[K(nx,ny)]) return [nx,ny]; } return null; };
  /* places keep the spot they were first drawn at, so the map never reshuffles as you explore */
  const SK = p => P[p].room ? 'r'+P[p].room : P[p].first, saved = M.pp = M.pp || {};
  /* the book's full map, worked out from every direction in it: each place sits where it really is */
  const FULL = (typeof window!=='undefined' && window.BOOKMAPS || {})[key];
  if(FULL){ for(const s of ord){ const sc = P[s].secs.find(x => FULL[x]); if(sc && !used[K(FULL[sc][0], FULL[sc][1])]) put(s, FULL[sc][0], FULL[sc][1]); } }
  else for(const s of ord){ const sp = saved[SK(s)]; if(sp && !used[K(sp[0],sp[1])]) put(s, sp[0], sp[1]); }
  let grew = true;
  while(grew){ grew = false;
    for(const s of ord){ if(pos[s]) continue;
      for(const [y, d] of (nb[s]||[])){ if(!pos[y]) continue; const p = along(pos[y][0], pos[y][1], OPP[d]); if(p){ put(s, p[0], p[1]); grew = true; break; } } } }
  const box = () => { const v = Object.values(pos); return v.length ? {lx:Math.min(...v.map(p=>p[0])), hx:Math.max(...v.map(p=>p[0])), ly:Math.min(...v.map(p=>p[1])), hy:Math.max(...v.map(p=>p[1]))} : null; };
  for(const s of ord){ if(pos[s]) continue;
    const local = {}, lu = {}, LK = (x,y) => x+','+y; local[s] = [0,0]; lu[LK(0,0)] = 1; const q = [s];
    while(q.length){ const x = q.shift(); for(const [y, d] of (nb[x]||[])){ if(local[y] || pos[y]) continue; const v = V[d]; let p = null;
      for(let k=1;k<8;k++){ const nx = local[x][0]+v[0]*k, ny = local[x][1]+v[1]*k; if(!lu[LK(nx,ny)]){ p = [nx,ny]; break; } }
      if(!p) continue; local[y] = p; lu[LK(p[0],p[1])] = 1; q.push(y); } }
    const L = Object.values(local), lx = Math.min(...L.map(p=>p[0])), ly = Math.min(...L.map(p=>p[1])), hx = Math.max(...L.map(p=>p[0]));
    const bb = box(); let ox, oy;
    if(!bb){ ox = -lx; oy = -ly; } else if(bb.hx + 3 + (hx-lx) <= Math.max(9, bb.hx)){ ox = bb.hx + 3 - lx; oy = bb.ly - ly; } else { ox = bb.lx - lx; oy = bb.hy + 3 - ly; }
    for(const [k, p] of Object.entries(local)){ let x = p[0]+ox, y = p[1]+oy; while(used[K(x,y)]) y += 1; put(k, x, y); } }
  if(!FULL) for(const s of ord) if(pos[s]) saved[SK(s)] = pos[s];
  /* unexplored exits: doors seen but not taken */
  const stubs = [], taken = {}; for(const [a,b2] of links){ const pa = pos[a], pb = pos[b2]; if(!pa||!pb||(pa[0]!==pb[0]&&pa[1]!==pb[1])) continue; const dx = Math.sign(pb[0]-pa[0]), dy = Math.sign(pb[1]-pa[1]); const d = dx>0?'E':dx<0?'W':dy>0?'S':'N'; (taken[a]=taken[a]||{})[d]=1; (taken[b2]=taken[b2]||{})[OPP[d]]=1; }
  for(const [sec, ex] of Object.entries(M.x||{})){ const p = pOf[sec]; if(!p || !pos[p]) continue;
    for(const [l, to, d] of ex){ if(!d || M.n[to] || (taken[p]&&taken[p][d])) continue; (taken[p]=taken[p]||{})[d]=1; stubs.push([p, d, l]); } }
  const xs = Object.values(pos).map(p=>p[0]), ys = Object.values(pos).map(p=>p[1]);
  const vb = M.vb = M.vb || {}; vb.mx = Math.min(vb.mx!=null?vb.mx:1e9, Math.min(...xs) - 1); vb.my = Math.min(vb.my!=null?vb.my:1e9, Math.min(...ys) - 1);
  const mx = vb.mx, my = vb.my, Mx = Math.max(...xs) + 1, My = Math.max(...ys) + 1;
  const C = 52, TOP = 26, X = p => (p[0]-mx)*C, Y = p => TOP + (p[1]-my)*C;
  const w = Math.max((Mx-mx)*C, 140), h = TOP + (My-my)*C;
  const seg = links.filter(([a,b2]) => pos[a] && pos[b2] && (FULL || pos[a][0]===pos[b2][0] || pos[a][1]===pos[b2][1] || Math.abs(pos[a][0]-pos[b2][0])===Math.abs(pos[a][1]-pos[b2][1]))).map(([a,b2]) => `<line x1="${X(pos[a])}" y1="${Y(pos[a])}" x2="${X(pos[b2])}" y2="${Y(pos[b2])}"/>`).join('');
  /* jumps (teleports, trapdoors, being carried off) would cut across the whole map, so each place lists its own instead */
  const jumpTo = {}; Object.keys(E).filter(k => !D[k]).map(k => k.split('>')).filter(([a,b2]) => pos[a] && pos[b2] && a!==b2 && !links.some(([x,y]) => (x===a&&y===b2)||(x===b2&&y===a))).forEach(([a,b2]) => { (jumpTo[a]=jumpTo[a]||[]).push(b2); });
  const jumps = Object.keys(jumpTo).map(a => `<circle class="jring" cx="${X(pos[a])}" cy="${Y(pos[a])}" r="${P[a].room?24:11}"><title>${esc(P[a].label)}: you were taken somewhere else from here</title></circle>`).join('');
  const st = stubs.map(([p, d, l]) => { const v = V[d], x = X(pos[p]), y = Y(pos[p]); return `<g class="stub"><title>${esc(l)}: not explored yet</title><line x1="${x}" y1="${y}" x2="${x+v[0]*22}" y2="${y+v[1]*22}"/><text x="${x+v[0]*30}" y="${y+v[1]*30+4}">?</text></g>`; }).join('');
  const nodes = ord.filter(s=>pos[s]).map(s=>{ const q = P[s], x = X(pos[s]), y = Y(pos[s]);
    const state = s===cur ? 'cur' : q.notes.includes('died here') ? 'dng' : q.notes.filter(n=>n!=='got out from here').length ? 'evt' : '';
    const tip = `<title>${esc(q.label)}${q.notes.length?': '+q.notes.map(esc).join(', '):''}</title>`;
    const info = `<b>${q.room ? esc(q.label) : q.first==='start' ? 'The start' : 'Corridor'}</b>${q.room ? '' : q.first==='start' ? '' : ` <span class="hint">(section ${esc(q.label)})</span>`}${q.notes.length?`<br>Here: ${q.notes.map(esc).join(' · ')}`:''}${jumpTo[s]?`<br>From here you were taken to ${[...new Set(jumpTo[s].map(z=>P[z].label))].map(esc).join(', ')} (shown with a dashed ring).`:''}${stubs.filter(z=>z[0]===s).length?`<br><span class="gnew">Not tried yet:</span> ${stubs.filter(z=>z[0]===s).map(z=>esc(z[2])).join(' · ')}`:''}`;
    if(q.room) return `<g class="mn room ${state}" data-info="${esc(info)}"><circle class="hit" cx="${x}" cy="${y}" r="20"/>${tip}<rect x="${x-16}" y="${y-16}" width="32" height="32" rx="2"/><text x="${x}" y="${y+5}">${esc(q.room)}</text></g>`;
    if(q.first==='start') return `<g class="mn start ${state}" data-info="${esc(info)}"><circle class="hit" cx="${x}" cy="${y}" r="20"/>${tip}<circle cx="${x}" cy="${y}" r="9"/><text class="lab" x="${x}" y="${y+24}">Start</text></g>`;
    return `<g class="mn path ${state}" data-info="${esc(info)}"><circle class="hit" cx="${x}" cy="${y}" r="20"/>${tip}<circle cx="${x}" cy="${y}" r="${state==='cur'?8:5}"/></g>`; }).join('');
  return `<div class="gmapsvg"><svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Map of the rooms you have found"><g class="compass"><line x1="${w-14}" y1="22" x2="${w-14}" y2="8"/><path d="M${w-18} 12 L${w-14} 5 L${w-10} 12 Z"/><text x="${w-26}" y="15">N</text></g><g class="ml">${seg}</g><g class="mj">${jumps}</g>${st}${nodes}</svg></div><p class="hint gmapkey">Squares are numbered rooms, dots are corridors. <b>?</b> is a door you have seen but not opened. A dashed ring marks a place that sent you somewhere else, such as a teleport or a trapdoor. Red is where you are. Tap anything on the map to see what happened there.</p><div class="gmapinfo hint">Tap a room or a dot on the map to see what happened there and the doors you haven't tried.</div>`;
}
function mapView(c, key){
  const M = (c.maps||{})[key]; if(!M || !Object.keys(M.n).length) return '';
  const bk = B()[key], lab = id => bk && bk.sectionLabel ? bk.sectionLabel(id) : id;
  const ids = Object.keys(M.n).sort((a,b)=>{ const pa = a.match(/^(\d+)(.*)$/)||[0,0,a], pb = b.match(/^(\d+)(.*)$/)||[0,0,b]; return (+pa[1]-+pb[1]) || String(pa[2]).localeCompare(String(pb[2])); });
  const outs = id => Object.keys(M.e).filter(k=>k.split('>')[0]===id).map(k=>k.split('>')[1]);
  return `<details class="gmap" open><summary>Your map of this book (${ids.length} section${ids.length===1?'':'s'})</summary><p class="hint">Everything ${esc(c.name||'this hero')} has found, kept across all trips. Each line is a path you have taken.</p>${mapSvg(c,key)}<details class="gmapd"><summary>Notes on each section</summary><ul class="gmapl">${ids.map(id=>{ const n = M.n[id], o = outs(id); return `<li${n.notes.includes('died here')?' class="gdanger"':''}><b>${esc(lab(id))}</b> <span class="hint">×${n.v}</span>${n.notes.length?` <span>${n.notes.map(esc).join(' · ')}</span>`:''}${o.length?`<br><small>leads to ${o.map(x=>esc(lab(x))).join(', ')}</small>`:''}</li>`; }).join('')}</ul></details></details>`;
}
function card(c){
  const key = c.g ? c.g.book : keyFor(c), bk = B()[key];
  if(!bk) return '';
  if(!c.g){
    const who = esc(c.name||'This hero'), done = (c.done||{})[key] || (key==='bc' ? c.bcDone : null), R = bk.rules||{};
    const head = api.setup ? 'Your hero' : 'Guided play';
    if((num(c.at.CON) <= 0 && (!api.setupReady || api.setupReady(c, bk))) || (done && done!=='out')){
      return `<section class="pn guide"><h2>Guided play</h2><p>${who} did not survive <i>${esc(bk.title)}</i>. Roll a new hero to try again. The new hero keeps the name; you can change it.</p>
      <div class="acts"><button class="go big" data-a="gnew">Roll a new hero</button></div>${mapView(c,key)}</section>`;
    }
    if(done==='out' && R.oneVisit){
      return `<section class="pn guide"><h2>Guided play</h2><p>${who} has already come out of <i>${esc(bk.title)}</i> alive. The book allows each hero one visit, so roll a new hero for another run, or take ${who} on to another adventure.</p>
      <div class="acts"><button class="go big" data-a="gnew">Roll a new hero</button><button data-a="gstart">Go in again anyway</button></div>${api.between?api.between(c,bk):''}${mapView(c,key)}</section>`;
    }
    if(api.setup && !api.setupReady(c, bk)) return `<section class="pn guide"><h2>${head}</h2>${api.cover?api.cover(key):''}${api.setup(c, bk)}</section>`;
    if(api.setup) return `<section class="pn guide"><h2>${head}</h2>${api.cover?api.cover(key):''}${done && api.between ? api.between(c,bk) : ''}${api.setup(c, bk)}<div class="acts"><button class="go big" data-a="gstart">${esc(bk.enterLabel || 'Enter '+bk.title)}</button></div>${mapView(c,key)}</section>`;
    return `<section class="pn guide"><h2>Guided play</h2>${api.cover?api.cover(key):''}<ul class="gtips">${bk.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><div class="acts"><button class="go big" data-a="gstart">Enter ${esc(bk.title)}</button></div></section>`;
  }
  const g = c.g;
  return `<section class="pn guide"><div class="ghd"><h2>${g.sec==='start'?'Page 1':'Section '+esc(book(c).sectionLabel(g.sec))}</h2><span class="ghl">${Object.keys(((c.maps||{})[g.book]||{n:{}}).n).length>1?'<button class="link" data-a="gtomap">Map</button>':''}${api.pdfOpen()?'':'<button class="link" data-a="gpage">Show your book</button>'}</span></div>
  ${g.sec==='start' && api.cover ? api.cover(key) : ''}<div class="gstep">${stepView(c)}</div>${api.lastRoll?api.lastRoll():''}${afflictions(c)}
  ${g.log.length?`<ol class="grecent">${g.log.slice(0,3).map(l=>`<li>${esc(l)}</li>`).join('')}</ol>`:''}
  <div class="gstats"><span>CON <b>${num(c.at.CON)}</b>/${num(c.max.CON)}</span><span>Gold <b>${num(c.gold)}</b>${num(c.silver)?` · ${c.silver} sp`:''}${num(c.copper)?` · ${c.copper} cp`:''}</span><span>AP <b>${num(c.ap)}</b></span><span>Armor <b>${armor(c)}</b></span>${(c.spells||[]).length?`<span>${spellStat(c)} <b>${num(c.at[spellStat(c)])}</b> for spells</span>`:''}${g.plus10?'<span>Monsters +10</span>':''}${g.lion?`<span>Lion trip · situation ${num(g.sit)||'–'} of 18</span>`:''}</div>
  ${apPanel(c)}
  ${mapView(c, g.book)}
  ${carrying(c)}
  ${rulingsPanel(c)}
  <details class="glog"><summary>What happened (${g.log.length})</summary><ol>${g.log.slice().reverse().map(l=>`<li>${esc(l)}</li>`).join('')}</ol></details>
  
  </section>`;
}
for(const k of Object.keys(A)){ const f = A[k]; A[k] = function(c, ...r){ const x = f.call(this, c, ...r); try{ nearMark(c); }catch(e){} return x; }; }
return {dirOf, mapView:(c,k)=>mapView(c,k), mapSvg:(c,k)=>mapSvg(c,k), places:(M,bk)=>places(M,bk), keyFor, label:(c)=>{const bk=book(c),s=c.g.sec;return {l:bk.sectionLabel?bk.sectionLabel(s):s,n:bk.sectionNote?bk.sectionNote(s):'',wm:!!((c.g.fight&&c.g.fight.wm)||(c.g.q[0]&&c.g.q[0].t==='wmfight'))}}, card, A, SPELLS, pageFor:(c, np)=>{ const bk = bookFor(c); if(!bk) return 1; const s = c.g ? ((c.g.fight&&c.g.fight.wm) || (c.g.q[0]&&c.g.q[0].t==='wmfight'&&!c.g.q[0].r) ? 'wm' : c.g.sec) : 'start'; return bk.pdfPage ? bk.pdfPage(s, np) : 1; }};
};
