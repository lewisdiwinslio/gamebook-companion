const FH = {mask293r:['203'], one363:['214']};
module.exports = v => { if(v && v.t==='fn' && v.to2) return v.to2; if(v && v.t==='fight'){ const o=[]; for(const k of ['onRound','postRound']) if(v[k] && FH[v[k]]) o.push(...FH[v[k]]); if(v.foeAt && v.foeAt.to) for(const z of v.foeAt.to) if(z.to2) o.push(...z.to2); return o; } return []; };
