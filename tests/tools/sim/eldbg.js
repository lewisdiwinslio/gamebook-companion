const fs=require('fs');let src=fs.readFileSync('/tmp/sim/simo2.js','utf8');
src=src.split('for(const startId of (process.env.ONLY')[0];
eval(src+`
const c=hero();GD.A.gstart(c);GD.A.ggo(c,process.env.SEC);
for(let i=0;i<(+process.env.N||3);i++){const html=GD.card(c);const step=(html.split('class="gstep"')[1]||'').slice(0,1500).replace(/<[^>]+>/g,' ').replace(/\\s+/g,' ');console.log('SEC',c.g.sec,'|',step.slice(0,400));
const re=/data-a="(g\\w+)"(?: data-v="([^"]*)")?(?: data-w="([^"]*)")?/g;const m=re.exec(html.split('class="gstep"')[1]||'');if(!m)break;GD.A[m[1]](c,m[2]||'1',m[3]);}
console.log('LOG',c.g.log.slice(-12).join(' || '));`);
