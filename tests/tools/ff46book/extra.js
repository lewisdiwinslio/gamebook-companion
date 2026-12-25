module.exports = v => { if(!v||v.t!=='fn')return [];
 const M={mo8:['199'],mo220:['168'],ghostsFight:['297'],ghosts53:['297'],ghosts106:['297'],ghosts165:['297'],spectre97:['52','77'],smoke13:['13'],golem296:['87'],golem241:['87','296','367','353'],golem241c:['296','367','353'],
  gaunts171:['107'],gauntR:['107'],gaunts376:['107'],demon375:['232'],relem275:['193','312'],relemR:['312'],de272:['310','384','356'],de272b:['384','356'],xbowDE:['196','256','316'],xbHit:['256'],xb2:['196'],xbMiss:['316'],
  xbow256:['338'],xbow256b:['338'],de196:['229'],xbow160:['292'],xb160:['292'],de292:['23'],zev283:['339','28','85','372','325'],zevHit:['325'],zev271:['325'],bird200:['351','23','242','374'],
  palace:['84','5','287','381','320','278','2','163','371','98','309'],shop7:['369','280'],sell369:['7','280'],spells360:['209','36','377','301','176'],hon100:['119','327','251','207','343'],wx354:['129','61'],wx2:['129','61'],
  shop7b:['369','280']};
 const PZ={5:140,14:80,26:81,32:180,64:100,98:44,147:243,164:360,189:270,200:374,313:162,351:54};
 const o=[...(M[v.f]||[])];
 if(v.f==='honIf') for(const [m,t] of v.lo) o.push(String(t));
 if(['r2p1le','r2p2le','r2m1le','deRace','daysIf','cmpS','zev28'].includes(v.f)) for(const k of ['y','n']){ const x=v[k]; if(typeof x==='number'||typeof x==='string') o.push(String(x)); else if(Array.isArray(x)) for(const z of x) if(z&&z.t==='goto') o.push(String(z.to)); }
 return o; };
