import sys,asyncio,json,re
from playwright.async_api import async_playwright
JS="""()=>{const svg=document.querySelector('svg');const vb=svg.viewBox.baseVal;
const T=[...svg.querySelectorAll('text')].filter(t=>t.textContent.trim()).map((t,i)=>{const b=t.getBBox();const m=t.getCTM();const p=(x,y)=>{const q=svg.createSVGPoint();q.x=x;q.y=y;return q.matrixTransform(m)};const a=p(b.x,b.y),c=p(b.x+b.width,b.y+b.height);return {i,t:t.textContent.trim(),ax:t.getAttribute('x'),ay:t.getAttribute('y'),cls:t.getAttribute('class')||'',x0:Math.min(a.x,c.x),y0:Math.min(a.y,c.y),x1:Math.max(a.x,c.x),y1:Math.max(a.y,c.y)}});
const ov=(a,b)=>Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0)>1&&Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0)>1;
const edge0=a=>a.x0<vb.x+22||a.y0<vb.y+22||a.x1>vb.x+vb.width-22||a.y1>vb.y+vb.height-22;
const edge=a=>edge0(a)||cross(a);
const regP=(cx,cy)=>{let best=-1,ar=1e18;R.forEach((r,i)=>{if(cx>r.x0&&cx<r.x1&&cy>r.y0&&cy<r.y1){const s=(r.x1-r.x0)*(r.y1-r.y0);if(s<ar){ar=s;best=i}}});return best};const reg=a=>regP((a.x0+a.x1)/2,(a.y0+a.y1)/2);
const movable=a=>/lm-lb|lm-region|lm-exl/.test(a.cls);
const R=[...svg.querySelectorAll('[stroke-width="2.6"][fill="#f1e6c9"]')].map(r=>{const b=r.getBBox();return {x0:b.x,y0:b.y,x1:b.x+b.width,y1:b.y+b.height}});
const cross=a=>R.some(r=>{const ix=Math.min(a.x1,r.x1)-Math.max(a.x0,r.x0),iy=Math.min(a.y1,r.y1)-Math.max(a.y0,r.y0);const inside=a.x0>=r.x0+6&&a.x1<=r.x1-6&&a.y0>=r.y0+6&&a.y1<=r.y1-6;return ix>0&&iy>0&&!inside&&!/lm-exl/.test(a.cls)});
const moves={};const cand0=[];for(let dx=-200;dx<=200;dx+=6)for(let dy=-60;dy<=60;dy+=6)if(dx||dy)cand0.push([dx,dy]);const cand=cand0.sort((p,q)=>(Math.abs(p[0])+2.2*Math.abs(p[1]))-(Math.abs(q[0])+2.2*Math.abs(q[1])));
T.forEach(a=>a.reg0=regP(+a.ax,+a.ay));for(let pass=0;pass<3;pass++){for(const a of [...T.filter(x=>/lm-region/.test(x.cls)),...T.filter(x=>!/lm-region/.test(x.cls))]){if(!movable(a))continue;const bad=edge(a)||T.some(b=>b!==a&&!(b.t===a.t&&Math.abs(a.x0-b.x0)<3&&Math.abs(a.y0-b.y0)<3)&&ov(a,b));if(!bad)continue;
 for(const [dx,dy] of cand){const n={...a,x0:a.x0+dx,x1:a.x1+dx,y0:a.y0+dy,y1:a.y1+dy};if(edge(n))continue;if(reg(n)!==a.reg0)continue;if(T.some(b=>b!==a&&!(b.t===a.t&&Math.abs(a.x0-b.x0)<3&&Math.abs(a.y0-b.y0)<3)&&ov(n,b)))continue;const kk=/lm-exl/.test(a.cls)?a.t+'@'+a.ax+','+a.ay:a.t;moves[kk]=[(moves[kk]||[0,0])[0]+dx,(moves[kk]||[0,0])[1]+dy];Object.assign(a,n);break;}}}
const left=[];for(let i=0;i<T.length;i++){if(edge0(T[i]))left.push(['EDGE',T[i].t]);if(cross(T[i]))left.push(['BORDER',T[i].t]);for(let j=i+1;j<T.length;j++)if(!(T[i].t===T[j].t&&Math.abs(T[i].x0-T[j].x0)<3&&Math.abs(T[i].y0-T[j].y0)<3)&&ov(T[i],T[j]))left.push(['OVER',T[i].t,T[j].t]);}
return {moves,left}}"""
async def main():
    res={}
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for k in sys.argv[1:]:
            pg=await b.new_page(); await pg.goto(f'file:///tmp/mx/{k}.html')
            r=await pg.evaluate(JS); res[k]=r; print(k, r['moves'], 'LEFT', r['left'])
        await b.close()
    json.dump(res,open('/tmp/mx/moves2.json','w'))
asyncio.run(main())
