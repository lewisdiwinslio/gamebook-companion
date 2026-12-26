global.window = global; global.BOOKS = {};
const fs = require('fs');
const key = process.argv[2], file = process.argv[3], K = +process.argv[4] || 20;
eval(fs.readFileSync('/home/claude/gamebook/sorg.js', 'utf8')); require(file); for (const b of ["sor1","sor2","sor3"]) require("/home/claude/gamebook/books/"+b+".js");
let s = 99; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: (() => { const L = {}; return () => L; })(), mapView: () => {}, pdfOpen: () => {}, lastRoll: () => {}};
const G = window.SORG(api);
const bk = BOOKS[key]; const extra = (process.argv[5] || '').split('|').filter(Boolean);
const stuck = {}, errs = {}, ends = {}, loops = {}; let wins = 0;
const S = Object.keys(bk.S).filter(k => k !== 'start');
for (const sec of S) for (let r = 0; r < K; r++) {
  const c = {name: 'Sim', book: bk.title, sys: bk.sys, inv: [], sf: {}};
  try {
    G.A.sgroll(c); G.A.sgpotpick(c, ['skill','strength','fortune'][r % 3]); if (bk.spellPick) { const L = bk.spellPick.list.map(x => x[0]); for (let i = 0; i < 40; i++) G.A.sgsp(c, L[Math.floor(R() * L.length)]); } G.A.sgstart(c);
    c.gold = Math.floor(R() * 40); c.prov = Math.floor(R() * 6);
    for (const it of extra) if (R() < 0.7) c.inv.push(it);
    if (R() < 0.5) c.sf.tattoo = 1;
    { const TT=['tBanish','tVeil','tHeal','tCircle','tMed','tSense','tSpeak']; for(const t of TT) if(R()<0.43) c.sf[t]=1; c.sf.hw=Math.floor(R()*4); c.sf.evil=Math.floor(R()*7); if(R()<0.3) c.inv.push('Demon-Slaying Sword'); if(R()<0.3) c.inv.push('Lantern'); if(R()<0.3) c.inv.push('Potion of Heroism'); if(R()<0.3) c.inv.push('Holy Amulet'); if(R()<0.2) c.sf.parch=1; if(R()<0.2) c.sf.orc=1; if(R()<0.2) c.sf.samatz=1; if(R()<0.2) c.sf.eyeFire=1; if(R()<0.15) c.sorW=null; if(process.env.RUL) { c.sf.rul={}; for(const r of bk.rulings) c.sf.rul[r.k]=R()<0.5?'a':'b'; } }
    G.enter(c, sec);
    let steps = 0;
    while (c.g && !c.g.over && steps < 3000) {
      steps++;
      const h = G.card(c); const btn = [...h.matchAll(/data-a="(sg[a-z]+)"(?: data-v="([^"]*)")?/g)].map(m => [m[1], m[2]]).filter(([a]) => !['sgquit','sgagain','sglibra','sgeatany','sgwield','sgkeepcard','sgpregen','sgtype','sgroll','sgnext','sgrule'].includes(a) && !(a==='sguse' && R() < 0.9) && !(a==='sgflee' && R() < 0.8));
      if (!btn.length) { stuck[c.g.sec] = (stuck[c.g.sec]||0) + 1; break; }
      const [a, v] = btn[Math.floor(R() * btn.length)]; if (a === 'sgnum') c._num = String(1 + Math.floor(R() * 3)); G.A[a](c, v);
    }
    if (c.g && c.g.over === 'win') wins++;
    if (c.g && !c.g.over && steps >= 3000) loops[c.g.sec] = (loops[c.g.sec]||0) + 1;
  } catch (e) { const k = sec + '@' + (c.g && c.g.sec) + ': ' + String(e.stack).split('\n').slice(0, 2).join(' | '); errs[k] = (errs[k]||0) + 1; }
}
console.log('wins', wins); console.log('stuck', JSON.stringify(stuck)); console.log('loops', JSON.stringify(loops)); console.log('errs', Object.keys(errs).length, JSON.stringify(errs, null, 1).slice(0, 4000));
