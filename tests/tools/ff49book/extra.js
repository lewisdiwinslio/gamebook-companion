module.exports = v => { if(!v||v.t!=='fn')return [];
 const M={beetle60:['46','283'],beetle60b:['46','283'],beetle254:['308','60','283'],beetle254b:['308','60','283'],beetle254c:['308','60','283'],beetleFight:['308'],
  slykk207:['267'],slykk207b:['267'],mould114:['83','134'],mould2:['83','134'],mould3:['83','134'],morn381f:['249','155','196'],morn155:['271','340','249'],morn155b:['249','271'],morn155c:['249','271'],
  ghost111:['22','150','131'],istu120:['70','6'],istu120b:['70','6'],istu256:['363'],circle:['19','188','115','178'],potRoll:['98','11'],potRoll2:['98','11'],
  lokiQ:['274','39','97','181','368','385'],shop263:[],day81:['152','175'],day265:['81','386'],dayMod:['152','175','81','386'],bow88:['297','207'],
  pz:[]};
 if(v.f==='pz') return v.to2||[];
 const o=[...(M[v.f]||[])];
 if(v.f==='dayIs3'){ for(const k in v.m) o.push(String(v.m[k])); o.push(String(v.n)); }
 if(!['herbs','ghostAdd','circleSet','skInit','stK','st2d','arrows'].includes(v.f)) for(const k of (v.f==='bowFight'?['win']:['y','n','win'])){ const x=v[k]; if(typeof x==='number'||typeof x==='string') o.push(String(x)); else if(Array.isArray(x)) for(const z of x) if(z&&z.t==='goto') o.push(String(z.to)); }
 return o; };
