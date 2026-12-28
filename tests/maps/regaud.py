import sys,asyncio
from playwright.async_api import async_playwright
JS="""()=>{const svg=document.querySelector('svg');const R=[...svg.querySelectorAll('[stroke-width="2.6"][fill="#f1e6c9"]')].map(r=>{const b=r.getBBox();return {x0:b.x,y0:b.y,x1:b.x+b.width,y1:b.y+b.height}});
const regP=(cx,cy)=>{let best=-1,ar=1e18;R.forEach((r,i)=>{if(cx>r.x0&&cx<r.x1&&cy>r.y0&&cy<r.y1){const s=(r.x1-r.x0)*(r.y1-r.y0);if(s<ar){ar=s;best=i}}});return best};
const bad=[];for(const t of svg.querySelectorAll('text.lm-lb')){const b=t.getBBox();const ax=+t.getAttribute('x'),ay=+t.getAttribute('y');const a=regP(ax,ay),c=regP(b.x+b.width/2,b.y+b.height/2);if(a!==c)bad.push(t.textContent)}return bad}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for k in sys.argv[1:]:
            pg=await b.new_page(); await pg.goto(f'file:///tmp/mx/{k}.html'); r=await pg.evaluate(JS)
            if r: print(k,r)
        await b.close()
asyncio.run(main())
