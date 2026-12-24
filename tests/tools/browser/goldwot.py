# The Way of the Tiger in the browser: replay the recorded winning path tap by tap, with the same dice as the test harness
import asyncio,json,sys,os
SHOTS=set(filter(None,os.environ.get('SHOT','').split(',')))
from playwright.async_api import async_playwright
G=json.load(open(sys.argv[1])); W=int(sys.argv[2]) if len(sys.argv)>2 else 1200; BK=sys.argv[3] if len(sys.argv)>3 else '1'; CG=json.load(open(sys.argv[4])) if len(sys.argv)>4 else None
INIT="""window.__lcg=null;(()=>{const gv=crypto.getRandomValues.bind(crypto);crypto.getRandomValues=a=>{if(window.__lcg!==null)throw new Error('seeded');return gv(a)};
const mr=Math.random;Math.random=()=>{if(window.__lcg===null)return mr();window.__lcg=(window.__lcg*1103515245+12345)&0x7fffffff;return window.__lcg/0x80000000}})();"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':W,'height':900},reduced_motion='reduce'); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); await pg.add_init_script(INIT)
    await pg.goto('file:///tmp/gt/live/index.html'); await pg.wait_for_timeout(500)
    await pg.evaluate("document.querySelectorAll('details.series').forEach(d=>d.open=true)")
    if not CG: await pg.click(f'[data-a=play][data-id="wot:{BK}"]'); await pg.wait_for_timeout(400)
    async def replay(GG, tagx):
      for i,x in enumerate(GG['acts']):
        a,v=x[0],x[1]
        sel=f'.guide [data-a="{a}"]'+(f'[data-v="{v}"]' if v!='' else ':not([data-v])')
        loc=pg.locator(sel+':not([disabled])')
        if not await loc.count():
            h=await pg.locator('.guide h2').first.inner_text(); print('DIVERGED at',tagx,i,a,v,'on',h); return False
        if len(x)>2: await pg.fill('#xspend',str(x[2]))
        await loc.first.evaluate("e=>{const d=e.closest('.dicebtn');if(d)d.dataset.rolled='1'}")
        await loc.first.click(force=True); await pg.wait_for_timeout(40)
        if SHOTS:
          h=await pg.locator('.guide h2').first.inner_text()
          for sp in list(SHOTS):
            if h.strip()=='Paragraph '+sp: SHOTS.discard(sp); await pg.screenshot(path=f'/tmp/gt/wot{BK}_at{sp}_{W}.png', full_page=bool(__import__('os').environ.get('FULL')))
      return True
    if CG:
      await pg.click(f'[data-a=play][data-id="wot:{int(BK)-1}"]'); await pg.wait_for_timeout(300)
      await pg.click('[data-a=wnew]'); await pg.wait_for_timeout(200)
      for d in CG['sk']: await pg.click(f'[data-a=wskill][data-v="{d}"]'); await pg.wait_for_timeout(80)
      await pg.evaluate(f"window.__lcg={CG['seed']}"); await pg.click('[data-a=wstart]'); await pg.wait_for_timeout(200)
      ok=await replay(CG,'carried book')
      h=await pg.locator('.gover').first.inner_text() if await pg.locator('.gover').count() else ''; print('first book', ok, h[:80])
      await pg.evaluate("window.__lcg=null")
      await pg.click('[data-a=wnext]'); await pg.wait_for_timeout(400)
      await pg.screenshot(path=f'/tmp/gt/wot{BK}_carry_card_{W}.png')
      await pg.evaluate(f"window.__lcg={G['seed']}"); await pg.click('[data-a=wcarry]'); await pg.wait_for_timeout(300)
    else:
      await pg.click('[data-a=wnew]'); await pg.wait_for_timeout(200)
      for d in G['sk']: await pg.click(f'[data-a=wskill][data-v="{d}"]'); await pg.wait_for_timeout(80)
      await pg.evaluate(f"window.__lcg={G['seed']}")
      await pg.click('[data-a=wstart]'); await pg.wait_for_timeout(300)
    for i,x in enumerate([] if not await replay(G,'this book') else []):
        a,v=x[0],x[1]
        sel=f'.guide [data-a="{a}"]'+(f'[data-v="{v}"]' if v!='' else ':not([data-v])')
        loc=pg.locator(sel+':not([disabled])')
        if not await loc.count():
            h=await pg.locator('.guide h2').first.inner_text(); print('DIVERGED at',i,a,v,'on',h); await pg.screenshot(path=f'/tmp/gt/wot{BK}_gold_div_{W}.png'); break
        if len(x)>2: await pg.fill('#xspend',str(x[2]))
        # the tumble before a roll only shows random faces: skip it so the dice match the test harness
        await loc.first.evaluate("e=>{const d=e.closest('.dicebtn');if(d)d.dataset.rolled='1'}")
        await loc.first.click(force=True); await pg.wait_for_timeout(60)
    h=await pg.locator('.guide h2').first.inner_text(); print('END',h,'goal',G.get('sec'),'taps',len(G['acts']))
    await pg.screenshot(path=f'/tmp/gt/wot{BK}_gold_end_{W}.png')
    if await pg.locator("[data-a=gtomap]").count():
        await pg.click("[data-a=gtomap]"); await pg.wait_for_timeout(900); await pg.screenshot(path=f"/tmp/gt/wot{BK}_gold_map_{W}.png", full_page=False)
    print('errs',errs); await b.close()
asyncio.run(main())
