# Crypt of the Vampire in the browser: take a ready-made hero, play by random taps
import asyncio,random,sys
from playwright.async_api import async_playwright
N=int(sys.argv[1]); seed=int(sys.argv[2]); W=int(sys.argv[3]) if len(sys.argv)>3 else 1200; PRE=int(sys.argv[4]) if len(sys.argv)>4 else 0
tag=f'{W}_{seed}'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':W,'height':900}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///tmp/gd6/root/index.html'); await pg.wait_for_timeout(500)
    await pg.evaluate("document.querySelectorAll('details.series').forEach(d=>d.open=true)")
    await pg.click('[data-a=play][data-id="gd:6"]'); await pg.wait_for_timeout(400)
    await pg.screenshot(path=f'/tmp/gt/gd6_setup_{tag}.png', full_page=True)
    await pg.click(f'[data-a=kpre][data-v="{PRE}"]'); await pg.wait_for_timeout(300)
    await pg.screenshot(path=f'/tmp/gt/gd6_ready_{tag}.png', full_page=True)
    await pg.click('[data-a=kstart]')
    try: await pg.wait_for_selector('.gstep', timeout=6000)
    except Exception: print('START SLOW'); await pg.click('[data-a=kstart]'); await pg.wait_for_selector('.gstep', timeout=6000)
    await pg.screenshot(path=f'/tmp/gt/gd6_start_{tag}.png', full_page=False)
    random.seed(seed); shots=0; kinds=set()
    for i in range(N):
        if await pg.locator('.gover').count(): print('OVER', (await pg.locator('.gover').inner_text())[:200]); await pg.screenshot(path=f'/tmp/gt/gd6_over_{tag}.png'); break
        if not await pg.locator('.gstep').count(): print('NO STEP', (await pg.locator('.guide').first.inner_text())[:300].replace('\n',' / ')); await pg.screenshot(path=f'/tmp/gt/gd6_nostep_{tag}.png'); break
        if await pg.locator('#knum').count(): await pg.fill('#knum','1')
        h=await pg.locator('.guide h2').first.inner_text(); t=(await pg.locator('.gstep').first.inner_text()).replace('\n',' / ')
        print(f'[{h}] {t[:160]}')
        for k,sel in [('fight','.gstep .gfight'),('test','.gstep [data-a=ktest]'),('take','.gstep [data-a=ktake]'),('flee','.gstep [data-a=kflee]')]:
            if k not in kinds and await pg.locator(sel).count(): kinds.add(k); await pg.screenshot(path=f'/tmp/gt/gd6_{k}_{tag}.png')
        btns=pg.locator('.gstep button:not([disabled])'); n=await btns.count()
        if not n: print('NO BUTTONS'); await pg.screenshot(path=f'/tmp/gt/gd6_nob_{tag}.png'); break
        await btns.nth(random.randrange(n)).click(force=True, timeout=5000); await pg.wait_for_timeout(350)
    await pg.screenshot(path=f"/tmp/gt/gd6_end_{tag}.png", full_page=False)
    if await pg.locator("[data-a=gtomap]").count():
        await pg.click("[data-a=gtomap]"); await pg.wait_for_timeout(900); await pg.screenshot(path=f"/tmp/gt/gd6_map_{tag}.png", full_page=False)
    print('errs',errs)
    await b.close()
asyncio.run(main())
