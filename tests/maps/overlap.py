import sys,asyncio,json
from playwright.async_api import async_playwright
JS="""()=>{const svg=document.querySelector('svg');const vb=svg.viewBox.baseVal;const T=[...svg.querySelectorAll('text')].filter(t=>t.textContent.trim()).map(t=>{const b=t.getBBox();const m=t.getCTM();const p=(x,y)=>{const q=svg.createSVGPoint();q.x=x;q.y=y;return q.matrixTransform(m)};const a=p(b.x,b.y),c=p(b.x+b.width,b.y+b.height);return {t:t.textContent.trim(),cls:t.getAttribute('class')||'',x0:Math.min(a.x,c.x),y0:Math.min(a.y,c.y),x1:Math.max(a.x,c.x),y1:Math.max(a.y,c.y)}});
const out=[];for(let i=0;i<T.length;i++){const a=T[i];if(a.x0<vb.x+2||a.y0<vb.y+2||a.x1>vb.x+vb.width-2||a.y1>vb.y+vb.height-2)out.push(['EDGE',a.t]);for(let j=i+1;j<T.length;j++){const b=T[j];const ix=Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0),iy=Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0);if(ix>1&&iy>1&&!(a.t===b.t&&Math.abs(a.x0-b.x0)<3&&Math.abs(a.y0-b.y0)<3))out.push(['OVER',a.t,b.t,Math.round(ix),Math.round(iy)])}}return out}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for k in sys.argv[1:]:
            pg=await b.new_page(); await pg.goto(f'file:///tmp/mx/{k}.html')
            r=await pg.evaluate(JS)
            print(k, len(r)); [print('   ',x) for x in r[:40]]
        await b.close()
asyncio.run(main())
