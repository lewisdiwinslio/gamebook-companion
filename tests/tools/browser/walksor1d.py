CHK=[]
import asyncio,random,sys
from playwright.async_api import async_playwright
N=int(sys.argv[1]); seed=int(sys.argv[2]); W=int(sys.argv[3]) if len(sys.argv)>3 else 1200
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':W,'height':900}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///tmp/gt/live/index.html'); await pg.wait_for_timeout(500)
    await pg.evaluate("document.querySelectorAll('details.series').forEach(d=>d.open=true)")
    await pg.click('[data-a=play][data-id="sor:1"]'); await pg.wait_for_timeout(400)
    await pg.screenshot(path=f'/tmp/gt/sor1_setup_{W}.png', full_page=False)
    for sel in ['[data-a=sgroll]']:
        if await pg.locator(sel).count(): await pg.click(sel); await pg.wait_for_timeout(300)
    await pg.screenshot(path=f'/tmp/gt/sor1_rolled_{W}.png', full_page=True)
    pots=pg.locator('[data-a=sgpotpick]')
    if await pots.count(): await pots.nth(seed%await pots.count()).click(); await pg.wait_for_timeout(200)
    await pg.click('[data-a=sgstart]'); await pg.wait_for_timeout(400)
    await pg.screenshot(path=f'/tmp/gt/sor1_start_{W}.png', full_page=False)
    random.seed(seed); shots=0
    for i in range(N):
        if await pg.locator('.gover').count(): print('OVER', (await pg.locator('.gover').inner_text())[:200]); break
        if await pg.locator('.groll').count():
            lnd=await pg.locator('.groll.landing').count()
            await pg.wait_for_timeout(1100)
            r=await pg.evaluate("()=>{const S=JSON.parse(localStorage.getItem('gamebook-companion.v1'));const g=document.querySelector('.guide .groll');if(!g)return null;const shown=[...g.querySelectorAll('.vsrow:first-child .die, :scope > .sudice .die')].map(d=>+d.getAttribute('aria-label'));return {shown,last:S.last.dice}}")
            CHK.append((lnd,r))
        h=await pg.locator('.guide h2').first.inner_text(); t=(await pg.locator('.gstep').first.inner_text()).replace('\n',' / ')
        print(f'[{h}] {t[:220]}')
        if await pg.locator('.gfight').count() and shots<2: await pg.screenshot(path=f'/tmp/gt/sor1_fight{shots}_{W}.png'); shots+=1
        btns=pg.locator('.gstep button:not([disabled])'); n=await btns.count()
        if not n: print('NO BUTTONS'); await pg.screenshot(path=f'/tmp/gt/sor1_nob_{W}.png'); break
        await btns.nth(random.randrange(n)).click(force=True, timeout=5000); await pg.wait_for_timeout(900)
    print('errs',errs)
    await b.close()
asyncio.run(main())
bad=[x for x in CHK if x[1] and x[1]['shown']!=x[1]['last']]
print('rolls',len(CHK),'landing',sum(1 for x in CHK if x[0]),'mismatch',len(bad),bad[:3])
