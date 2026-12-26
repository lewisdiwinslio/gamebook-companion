# The Chasm of Doom in the browser: a new Lone Wolf with the Holmgard equipment, or (CARRY=1) a hero carried on from a Caverns of Kalte win
import asyncio,random,sys,json,os
from playwright.async_api import async_playwright
N=int(sys.argv[1]); seed=int(sys.argv[2]); W=int(sys.argv[3]) if len(sys.argv)>3 else 1200; CARRY=os.environ.get('CARRY')=='1'
tag=('carry' if CARRY else 'new')+f'_{W}'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':W,'height':900}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///tmp/gt/live/index.html'); await pg.wait_for_timeout(500)
    if CARRY:
        h=json.load(open('/tmp/gt/lw3won.json')); del h['id']
        # make the app's own Lone Wolf first, then give him the finished Flight from the Dark state
        await pg.evaluate("document.querySelectorAll('details.series').forEach(d=>d.open=true)")
        await pg.click('[data-a=play][data-id="lw:3"]'); await pg.wait_for_timeout(400)
        await pg.evaluate("h=>{const K='gamebook-companion.v1';const d=JSON.parse(localStorage.getItem(K));const c=d.chars.find(x=>x.sys==='lw');const id=c.id;Object.assign(c,h,{id,campaign:true,g:null});d.view='lib';localStorage.setItem(K,JSON.stringify(d));}", h)
        await pg.reload(); await pg.wait_for_timeout(500)
    await pg.evaluate("document.querySelectorAll('details.series').forEach(d=>d.open=true)")
    await pg.click('[data-a=play][data-id="lw:4"]'); await pg.wait_for_timeout(400)
    await pg.screenshot(path=f'/tmp/gt/lw4_setup_{tag}.png', full_page=True)
    if CARRY:
        await pg.click('[data-a=lwcarry]'); await pg.wait_for_timeout(300)
        await pg.click('[data-a=lwdisc][data-v="Mindshield"]'); await pg.wait_for_timeout(150)
    else:
        await pg.click('[data-a=lwroll]'); await pg.wait_for_timeout(300)
        for d in ['Sixth Sense','Hunting','Healing','Mindblast','Animal Kinship']:
            await pg.click(f'[data-a=lwdisc][data-v="{d}"]'); await pg.wait_for_timeout(120)
    for i in (['2','5','7','8','9','10'] if CARRY else ['0','2','3','5','7','8']): await pg.click(f'[data-a=lwarm][data-v="{i}"]'); await pg.wait_for_timeout(120)
    await pg.screenshot(path=f'/tmp/gt/lw4_ready_{tag}.png', full_page=True)
    await pg.click('[data-a=lwstart]'); await pg.wait_for_timeout(400)
    await pg.screenshot(path=f'/tmp/gt/lw4_start_{tag}.png', full_page=False)
    random.seed(seed); shots=0; seen=[]
    for i in range(N):
        if await pg.locator('.gover').count(): print('OVER', (await pg.locator('.gover').inner_text())[:200]); await pg.screenshot(path=f'/tmp/gt/lw4_over_{tag}.png'); break
        h=await pg.locator('.guide h2').first.inner_text(); t=(await pg.locator('.gstep').first.inner_text()).replace('\n',' / ')
        print(f'[{h}] {t[:160]}'); seen.append(h)
        if 'RATIO' in t.upper() and shots<2: await pg.screenshot(path=f'/tmp/gt/lw4_fight{shots}_{tag}.png'); shots+=1
        btns=pg.locator('.gstep button:not([disabled])'); n=await btns.count()
        if not n: print('NO BUTTONS'); await pg.screenshot(path=f'/tmp/gt/lw4_nob_{tag}.png'); break
        await btns.nth(random.randrange(n)).click(force=True, timeout=5000); await pg.wait_for_timeout(500)
    await pg.screenshot(path=f'/tmp/gt/lw4_end_{tag}.png', full_page=False)
    if await pg.locator('[data-a=gtomap]').count():
        await pg.click('[data-a=gtomap]'); await pg.wait_for_timeout(700)
        await pg.screenshot(path=f'/tmp/gt/lw4_map_{tag}.png', full_page=False)
    print('errs',errs)
    await b.close()
asyncio.run(main())
