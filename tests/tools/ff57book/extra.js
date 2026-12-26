const FH = {skulk53:['307'], globeRound:['346']};
module.exports = v => { if(v && v.t==='fn' && v.to2) return v.to2; if(v && v.t==='fight'){ const o=[]; for(const k of ['onRound','postRound']) if(v[k] && FH[v[k]]) o.push(...FH[v[k]]); return o; } return []; };
