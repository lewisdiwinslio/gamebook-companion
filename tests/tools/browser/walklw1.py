import asyncio,random,sys
from playwright.async_api import async_playwright
N=int(sys.argv[1]); seed=int(sys.argv[2]); W=int(sys.argv[3]) if len(sys.argv)>3 else 1200
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':W,'height':900}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///tmp/gt/live/index.html'); await pg.wait_for_timeout(500)
    await pg.evaluate("document.querySelectorAll('details.series').forEach(d=>d.open=true)")
    await pg.click('[data-a=play][data-id="lw:1"]'); await pg.wait_for_timeout(400)
    await pg.screenshot(path=f'/tmp/gt/lw1_setup_{W}.png', full_page=False)
    await pg.click('[data-a=lwroll]'); await pg.wait_for_timeout(300)
    for d in ['Sixth Sense','Hunting','Healing','Mindblast','Weaponskill']:
        await pg.click(f'[data-a=lwdisc][data-v="{d}"]'); await pg.wait_for_timeout(120)
    await pg.screenshot(path=f'/tmp/gt/lw1_rolled_{W}.png', full_page=True)
    await pg.click('[data-a=lwstart]'); await pg.wait_for_timeout(400)
    await pg.screenshot(path=f'/tmp/gt/lw1_start_{W}.png', full_page=False)
    random.seed(seed); shots=0
    for i in range(N):
        if await pg.locator('.gover').count(): print('OVER', (await pg.locator('.gover').inner_text())[:200]); await pg.screenshot(path=f'/tmp/gt/lw1_over_{W}.png'); break
        h=await pg.locator('.guide h2').first.inner_text(); t=(await pg.locator('.gstep').first.inner_text()).replace('\n',' / ')
        print(f'[{h}] {t[:200]}')
        if 'COMBAT' in t.upper() and 'RATIO' in t.upper() and shots<2: await pg.screenshot(path=f'/tmp/gt/lw1_fight{shots}_{W}.png'); shots+=1
        btns=pg.locator('.gstep button:not([disabled])'); n=await btns.count()
        if not n: print('NO BUTTONS'); await pg.screenshot(path=f'/tmp/gt/lw1_nob_{W}.png'); break
        await btns.nth(random.randrange(n)).click(force=True, timeout=5000); await pg.wait_for_timeout(700)
    await pg.screenshot(path=f'/tmp/gt/lw1_end_{W}.png', full_page=False)
    if await pg.locator('[data-a=gtomap]').count():
        await pg.click('[data-a=gtomap]'); await pg.wait_for_timeout(600)
        await pg.screenshot(path=f'/tmp/gt/lw1_map_{W}.png', full_page=False)
    await pg.screenshot(path=f'/tmp/gt/lw1_end_{W}.png', full_page=True)
    print('errs',errs)
    await b.close()
asyncio.run(main())
