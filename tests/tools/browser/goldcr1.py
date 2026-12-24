# Bloodfeud of Altheus in the browser: replay the recorded winning path tap by tap, with the same dice as the test harness
import asyncio,json,sys
from playwright.async_api import async_playwright
G=json.load(open(sys.argv[1])); W=int(sys.argv[2]) if len(sys.argv)>2 else 1200
INIT="""window.__lcg=null;(()=>{const gv=crypto.getRandomValues.bind(crypto);crypto.getRandomValues=a=>{if(window.__lcg!==null)throw new Error('seeded');return gv(a)};
const mr=Math.random;Math.random=()=>{if(window.__lcg===null)return mr();window.__lcg=(window.__lcg*1103515245+12345)&0x7fffffff;return window.__lcg/0x80000000}})();"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':W,'height':900},reduced_motion='reduce'); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); await pg.add_init_script(INIT)
    await pg.goto('file:///tmp/gt/live/index.html'); await pg.wait_for_timeout(500)
    await pg.evaluate("document.querySelectorAll('details.series').forEach(d=>d.open=true)")
    await pg.click('[data-a=play][data-id="crc:1"]'); await pg.wait_for_timeout(400)
    await pg.evaluate(f"window.__lcg={G['seed']}")
    await pg.click('[data-a=xstart]'); await pg.wait_for_timeout(300)
    for i,x in enumerate(G['acts']):
        a,v=x[0],x[1]
        sel=f'.guide [data-a="{a}"]'+(f'[data-v="{v}"]' if v!='' else ':not([data-v])')
        loc=pg.locator(sel+':not([disabled])')
        if not await loc.count():
            h=await pg.locator('.guide h2').first.inner_text(); print('DIVERGED at',i,a,v,'on',h); await pg.screenshot(path=f'/tmp/gt/cr1_gold_div_{W}.png'); break
        if len(x)>2: await pg.fill('#xspend',str(x[2]))
        # the tumble before a roll only shows random faces: skip it so the dice match the test harness
        await loc.first.evaluate("e=>{const d=e.closest('.dicebtn');if(d)d.dataset.rolled='1'}")
        await loc.first.click(force=True); await pg.wait_for_timeout(60)
    h=await pg.locator('.guide h2').first.inner_text(); print('END',h,'goal',G['goal'],'taps',len(G['acts']))
    await pg.screenshot(path=f'/tmp/gt/cr1_gold_end_{W}.png')
    if await pg.locator("[data-a=gtomap]").count():
        await pg.click("[data-a=gtomap]"); await pg.wait_for_timeout(900); await pg.screenshot(path=f"/tmp/gt/cr1_gold_map_{W}.png", full_page=False)
    print('errs',errs); await b.close()
asyncio.run(main())
