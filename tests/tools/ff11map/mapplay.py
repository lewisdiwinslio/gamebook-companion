import asyncio,random
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1200,'height':900}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///tmp/gt/live/index.html'); await pg.wait_for_timeout(500)
    await pg.evaluate("document.querySelectorAll('details.series').forEach(d=>d.open=true)")
    await pg.click('[data-a=play][data-id="ff:11"]'); await pg.wait_for_timeout(400)
    await pg.click('[data-a=sgroll]'); await pg.wait_for_timeout(300)
    pots=pg.locator('[data-a=sgpotpick]')
    if await pots.count(): await pots.nth(0).click()
    await pg.click('[data-a=sgstart]'); await pg.wait_for_timeout(400)
    random.seed(5)
    for i in range(30):
        if await pg.locator('.gover').count(): break
        btns=pg.locator('.gstep button:not([disabled])'); n=await btns.count()
        if not n: break
        await btns.nth(random.randrange(n)).click(force=True); await pg.wait_for_timeout(300)
    m=pg.locator('text=Map').first
    await m.click(); await pg.wait_for_timeout(800)
    await pg.screenshot(path='/tmp/ff11/mapplay.png')
    print('errs',errs)
    await b.close()
asyncio.run(main())
