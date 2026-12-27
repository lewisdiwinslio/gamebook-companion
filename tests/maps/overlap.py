import sys,asyncio,json
from playwright.async_api import async_playwright
JS="""(BORDER)=>{const svg=document.querySelector('svg');const vb=svg.viewBox.baseVal;const T=[...svg.querySelectorAll('text')].filter(t=>t.textContent.trim()).map(t=>{const b=t.getBBox();const m=t.getCTM();const p=(x,y)=>{const q=svg.createSVGPoint();q.x=x;q.y=y;return q.matrixTransform(m)};const a=p(b.x,b.y),c=p(b.x+b.width,b.y+b.height);return {t:t.textContent.trim(),cls:t.getAttribute('class')||'',x0:Math.min(a.x,c.x),y0:Math.min(a.y,c.y),x1:Math.max(a.x,c.x),y1:Math.max(a.y,c.y)}});
const out=[];for(let i=0;i<T.length;i++){const a=T[i];if(a.x0<vb.x+2||a.y0<vb.y+2||a.x1>vb.x+vb.width-2||a.y1>vb.y+vb.height-2)out.push(['EDGE',a.t]);for(let j=i+1;j<T.length;j++){const b=T[j];const ix=Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0),iy=Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0);if(ix>1&&iy>1&&!(a.t===b.t&&Math.abs(a.x0-b.x0)<3&&Math.abs(a.y0-b.y0)<3))out.push(['OVER',a.t,b.t,Math.round(ix),Math.round(iy)])}}const R=[...svg.querySelectorAll('[stroke-width="2.6"][fill="#f1e6c9"]')].map(r=>{const b=r.getBBox();return {x0:b.x,y0:b.y,x1:b.x+b.width,y1:b.y+b.height}});for(const a of T){for(const r of R){const ix=Math.min(a.x1,r.x1)-Math.max(a.x0,r.x0),iy=Math.min(a.y1,r.y1)-Math.max(a.y0,r.y0);const inside=a.x0>=r.x0+6&&a.x1<=r.x1-6&&a.y0>=r.y0+6&&a.y1<=r.y1-6;if(BORDER&&ix>0&&iy>0&&!inside&&!a.t.startsWith('to '))out.push(['BORDER',a.t,Math.round(r.x0),Math.round(r.y0),'L',Math.round(r.x0+6-a.x0),'R',Math.round(a.x1-r.x1+6),'T',Math.round(r.y0+6-a.y0),'B',Math.round(a.y1-r.y1+6)])}}return out}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for k in sys.argv[1:]:
            pg=await b.new_page(); await pg.goto(f'file:///tmp/mx/{k}.html')
            r=await pg.evaluate(JS, __import__('os').environ.get('BORDER')=='1')
            print(k, len(r)); [print('   ',x) for x in r[:40]]
        await b.close()
asyncio.run(main())
