/* Random-walk every section of a Lone Wolf book: no stuck states, no errors, wins reachable. */
global.window = global; global.BOOKS = {};
const fs = require('fs');
const key = process.argv[2], file = process.argv[3], K = +process.argv[4] || 20;
eval(fs.readFileSync('/home/claude/gamebook/lwg.js', 'utf8')); require(file);
let s = 99; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m]), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: (() => { const L = {}; return () => L; })(), mapView: () => '', pdfOpen: () => {}, lastRoll: () => {}};
const G = window.LWG(api);
const bk = BOOKS[key];
const KAI = ['Camouflage','Hunting','Sixth Sense','Tracking','Healing','Weaponskill','Mindshield','Mindblast','Animal Kinship','Mind Over Matter'];
const stuck = {}, errs = {}, ends = {}, loops = {}; let wins = 0;
const S = process.argv[5] ? process.argv[5].split(',') : Object.keys(bk.S);
const skip = ['lwquit','lwagain','lwrewind','lwnext','lwrule','lwwield','lwroll','lwdisc','lwstart'];
for (const sec of S) for (let r = 0; r < K; r++) {
  const c = {name: 'Sim', book: bk.title, sys: 'lw', sf: {}};
  try {
    G.A.lwroll(c); const D = KAI.slice().sort(() => R() - 0.5).slice(0, bk.discCount || 5); for (const d of D) G.A.lwdisc(c, d); if(bk.armoury){ const A=bk.armoury.items.map((_,i)=>i).sort(()=>R()-0.5); let nW=0,nP=0;for(const i of A){ if(nP>=(bk.armoury.pick||2)) break; if(bk.armoury.items[i][1]==='weapon'){ if(nW>=2) continue; nW++; } nP++; G.A.lwarm(c,String(i)); } } G.A.lwstart(c);
    if (!c.g) throw new Error('did not start');
    if (sec !== 'start') G.enter(c, sec);
    let steps = 0;
    while (c.g && !c.g.over && steps < 3000) {
      steps++;
      const h = G.card(c); const btn = [...h.matchAll(/<button[^>]*data-a="(lw[a-z]+)"(?: data-v="([^"]*)")?[^>]*>/g)].filter(m => !/ disabled/.test(m[0])).map(m => [m[1], m[2]]).filter(([a]) => !skip.includes(a) && !(a === 'lwuse' && R() < 0.9) && !(a === 'lwevade' && R() < 0.7) && !(a === 'lwloseskip'));
      if (!btn.length && /data-a="lwloseskip"/.test(h)) btn.push(['lwloseskip', undefined]);
      if (!btn.length) { stuck[c.g.sec] = (stuck[c.g.sec] || 0) + 1; if(process.env.DBG) console.log("STUCK", c.g.log.slice(-6).join(" | "), c.g.sec, JSON.stringify(c.g.q[0]).slice(0,300), JSON.stringify({inv:c.inv,meals:c.meals,w:c.wpns,sp:c.special})); break; }
      const [a, v] = btn[Math.floor(R() * btn.length)]; if(a === 'lwnum'){ const q = c.g.q[0] || {}; const lo = +q.min || 0, hi = +q.max || lo + 9; c._num = String(lo + Math.floor(R() * (hi - lo + 1))); } G.A[a](c, v && v.replace(/&amp;/g, '&').replace(/&quot;/g, '"'));
    }
    if (c.g && c.g.over) ends[c.g.over] = (ends[c.g.over] || 0) + 1;
    if (c.g && c.g.over === 'win') wins++;
    /* a book can name places where it lets the reader stay as long as they like (Fire on the Water's gaming-house and coach station) */
    if (c.g && !c.g.over && steps >= 3000 && !(bk.loops || []).includes(String(c.g.sec))) loops[c.g.sec] = (loops[c.g.sec] || 0) + 1;
  } catch (e) { const k = sec + '@' + (c.g && c.g.sec) + ': ' + String(e.stack).split('\n').slice(0, 2).join(' | '); errs[k] = (errs[k] || 0) + 1; }
}
console.log('wins', wins, JSON.stringify(ends)); console.log('stuck', JSON.stringify(stuck)); console.log('loops', JSON.stringify(loops)); console.log('errs', Object.keys(errs).length, JSON.stringify(errs, null, 1).slice(0, 4000));
