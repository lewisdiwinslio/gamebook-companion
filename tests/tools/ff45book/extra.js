module.exports = v => { if(!v||v.t!=='fn')return [];
 const M={golem13:['263'],golem131:['255','307'],leech99:['203','250'],leech2:['203','250'],karanth339:['45'],karanth2:['45'],items235:['132','179','220','360'],pay270:['388','223'],
  fel68:['109','169'],felP:['109','169'],felF:['109','169'],felA:['169'],duel223:['388'],gob344:['239'],gobB:['239'],grappler389:['55','371'],harp8:['91'],run153:['15','367','317','285'],run153b:['15','367','317','285'],
  climb22:['218','86'],climb254:['321','102'],climb364:['256','174'],snake117:['211'],snakeW:['211']};
 const o=[...(M[v.f]||[])]; for(const k of (v.f==='trail'||v.f==='setSt'?[]:['y','n','after','luckTo'])){ const x=v[k]; if(typeof x==='number'||typeof x==='string') o.push(String(x)); else if(Array.isArray(x)) for(const z of x) if(z&&z.t==='goto') o.push(String(z.to)); }
 if(v.f==='ser'){ o.push(v.id==='s287'?'238':'123'); }
 return o; };
