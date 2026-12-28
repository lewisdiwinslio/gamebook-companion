import sys,asyncio
from playwright.async_api import async_playwright
JS="""()=>{const svg=document.querySelector('svg');const R=[...svg.querySelectorAll('[stroke-width="2.6"][fill="#f1e6c9"]')].map(r=>{const b=r.getBBox();const t=[...svg.querySelectorAll('text.lm-inset')].find(t=>{const x=+t.getAttribute('x'),y=+t.getAttribute('y');return x>b.x&&x<b.x+60&&y>b.y&&y<b.y+60});return {x0:b.x,y0:b.y,x1:b.x+b.width,y1:b.y+b.height,t:t?t.textContent:'?'}});
const o=[];for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i],b=R[j];const ix=Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0),iy=Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0);if(ix>2&&iy>2)o.push([a.t,b.t,Math.round(ix),Math.round(iy)])}
const vb=svg.viewBox.baseVal;const misc=[...svg.querySelectorAll('text')].filter(t=>/^(N|\\d+ (leagues|feet|paces|miles))$/.test(t.textContent.trim())).map(t=>{const b=t.getBBox();const m=t.getCTM();const q=svg.createSVGPoint();q.x=b.x;q.y=b.y;const p=q.matrixTransform(m);return {t:t.textContent.trim(),x:p.x,y:p.y}}).filter(p=>R.some(r=>p.x>r.x0-30&&p.x<r.x1+30&&p.y>r.y0-30&&p.y<r.y1+30)).map(p=>p.t);
return {o,misc}}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for k in sys.argv[1:]:
            pg=await b.new_page(); await pg.goto(f'file:///tmp/mx/{k}.html'); r=await pg.evaluate(JS)
            if r['o'] or r['misc']: print(k,r)
        await b.close()
asyncio.run(main())
