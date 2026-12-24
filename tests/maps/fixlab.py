import sys,asyncio,json,re
from playwright.async_api import async_playwright
JS="""()=>{const svg=document.querySelector('svg');const vb=svg.viewBox.baseVal;
const T=[...svg.querySelectorAll('text')].filter(t=>t.textContent.trim()).map((t,i)=>{const b=t.getBBox();const m=t.getCTM();const p=(x,y)=>{const q=svg.createSVGPoint();q.x=x;q.y=y;return q.matrixTransform(m)};const a=p(b.x,b.y),c=p(b.x+b.width,b.y+b.height);return {i,t:t.textContent.trim(),ax:t.getAttribute('x'),ay:t.getAttribute('y'),cls:t.getAttribute('class')||'',x0:Math.min(a.x,c.x),y0:Math.min(a.y,c.y),x1:Math.max(a.x,c.x),y1:Math.max(a.y,c.y)}});
const ov=(a,b)=>Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0)>1&&Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0)>1;
const edge=a=>a.x0<vb.x+22||a.y0<vb.y+22||a.x1>vb.x+vb.width-22||a.y1>vb.y+vb.height-22;
const movable=a=>/lm-lb|lm-region|lm-exl/.test(a.cls);
const moves={};const cand=[];for(const r of [6,10,14,18,24,30,38,46])for(const [dx,dy] of [[0,-1],[0,1],[1,0],[-1,0],[1,-1],[-1,-1],[1,1],[-1,1]])cand.push([dx*r*(dx&&dy?1:1.6),dy*r]);
for(let pass=0;pass<3;pass++){for(const a of [...T.filter(x=>/lm-region/.test(x.cls)),...T.filter(x=>!/lm-region/.test(x.cls))]){if(!movable(a))continue;const bad=edge(a)||T.some(b=>b!==a&&!(b.t===a.t&&Math.abs(a.x0-b.x0)<3&&Math.abs(a.y0-b.y0)<3)&&ov(a,b));if(!bad)continue;
 for(const [dx,dy] of cand){const n={...a,x0:a.x0+dx,x1:a.x1+dx,y0:a.y0+dy,y1:a.y1+dy};if(edge(n))continue;if(T.some(b=>b!==a&&!(b.t===a.t&&Math.abs(a.x0-b.x0)<3&&Math.abs(a.y0-b.y0)<3)&&ov(n,b)))continue;const kk=/lm-exl/.test(a.cls)?a.t+'@'+a.ax+','+a.ay:a.t;moves[kk]=[(moves[kk]||[0,0])[0]+dx,(moves[kk]||[0,0])[1]+dy];Object.assign(a,n);break;}}}
const left=[];for(let i=0;i<T.length;i++){if(edge(T[i]))left.push(['EDGE',T[i].t]);for(let j=i+1;j<T.length;j++)if(!(T[i].t===T[j].t&&Math.abs(T[i].x0-T[j].x0)<3&&Math.abs(T[i].y0-T[j].y0)<3)&&ov(T[i],T[j]))left.push(['OVER',T[i].t,T[j].t]);}
return {moves,left}}"""
async def main():
    res={}
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for k in sys.argv[1:]:
            pg=await b.new_page(); await pg.goto(f'file:///tmp/mx/{k}.html')
            r=await pg.evaluate(JS); res[k]=r; print(k, r['moves'], 'LEFT', r['left'])
        await b.close()
    json.dump(res,open('/tmp/mx/moves.json','w'))
asyncio.run(main())
