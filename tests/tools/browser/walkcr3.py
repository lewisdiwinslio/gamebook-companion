# Bloodfeud of Altheus in the browser: play by random taps
import asyncio,random,sys
from playwright.async_api import async_playwright
N=int(sys.argv[1]); seed=int(sys.argv[2]); W=int(sys.argv[3]) if len(sys.argv)>3 else 1200; PRE=int(sys.argv[4]) if len(sys.argv)>4 else 0
tag=f'{W}_{seed}'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':W,'height':900}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///tmp/gt/live/index.html'); await pg.wait_for_timeout(500)
    await pg.evaluate("document.querySelectorAll('details.series').forEach(d=>d.open=true)")
    await pg.click('[data-a=play][data-id="crc:3"]'); await pg.wait_for_timeout(400)
    await pg.screenshot(path=f'/tmp/gt/cr3_setup_{tag}.png', full_page=True)
    await pg.click('[data-a=xstart]'); await pg.wait_for_timeout(400)
    await pg.screenshot(path=f'/tmp/gt/cr3_start_{tag}.png', full_page=False)
    random.seed(seed); shots=0; kinds=set()
    for i in range(N):
        if await pg.locator('.gover').count(): print('OVER', (await pg.locator('.gover').inner_text())[:200]); await pg.screenshot(path=f'/tmp/gt/cr3_over_{tag}.png'); break
        h=await pg.locator('.guide h2').first.inner_text(); t=(await pg.locator('.gstep').first.inner_text()).replace('\n',' / ')
        print(f'[{h}] {t[:160]}')
        for k,sel in [('fight','.gstep [data-a=xatk]'),('roll','.gstep .dicebtn'),('aid','.gstep [data-a=xaid]'),('zeus','.gstep [data-a=xzeus]'),('hint','.gstep [data-a=xhint]'),('race','.gstep .xrace'),('box','.gstep [data-v^="box:"]'),('boat','.gstep [data-v^="boat:"]'),('golden','.gstep [data-v^="golden:"]'),('fleece','.gstep [data-v^="fleece:"]'),('cart','.gstep [data-v^="cart:"]')]:
            if k not in kinds and await pg.locator(sel).count(): kinds.add(k); await pg.screenshot(path=f'/tmp/gt/cr3_{k}_{tag}.png')
        if h.strip()=='Paragraph 1' and await pg.locator('.gstep [data-a=xhint]').count(): await pg.click('.gstep [data-a=xhint]'); await pg.wait_for_timeout(300); continue
        btns=pg.locator('.gstep button:not([disabled])'); n=await btns.count()
        if not n: print('NO BUTTONS'); await pg.screenshot(path=f'/tmp/gt/cr3_nob_{tag}.png'); break
        await btns.nth(random.randrange(n)).click(force=True, timeout=5000); await pg.wait_for_timeout(350)
    await pg.screenshot(path=f"/tmp/gt/cr3_end_{tag}.png", full_page=False)
    if await pg.locator("[data-a=gtomap]").count():
        await pg.click("[data-a=gtomap]"); await pg.wait_for_timeout(900); await pg.screenshot(path=f"/tmp/gt/cr3_map_{tag}.png", full_page=False)
    print('errs',errs)
    await b.close()
asyncio.run(main())
