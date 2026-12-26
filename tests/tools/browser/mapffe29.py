import asyncio,random,sys
from playwright.async_api import async_playwright
W=int(sys.argv[1]); PICK=[int(x) for x in sys.argv[2].split(',')]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':W,'height':900}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///tmp/gt/live/index.html'); await pg.wait_for_timeout(500)
    await pg.evaluate("document.querySelectorAll('details.series').forEach(d=>d.open=true)")
    await pg.click('[data-a=play][data-id="ff:Howl of the Werewolf"]'); await pg.wait_for_timeout(400)
    await pg.click('[data-a=sgroll]'); await pg.wait_for_timeout(300)
    pots=pg.locator('[data-a=sgpotpick]')
    if await pots.count(): await pots.nth(0).click()
    await pg.click('[data-a=sgstart]'); await pg.wait_for_timeout(400)
    for k in PICK:
        btns=pg.locator('.gstep button:not([disabled])'); n=await btns.count()
        if not n: break
        await btns.nth(min(k,n-1)).click(force=True); await pg.wait_for_timeout(500)
    print((await pg.locator('.guide h2').first.inner_text()))
    if await pg.locator('[data-a=gtomap]').count(): await pg.click('[data-a=gtomap]'); await pg.wait_for_timeout(900)
    await pg.screenshot(path=f'/tmp/gt/ffe29_map_{W}.png', full_page=False)
    print('errs',errs); await b.close()
asyncio.run(main())
