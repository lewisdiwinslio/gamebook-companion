# GrailQuest in the browser: replay the recorded winning path tap by tap, with the same dice as the test harness
# usage: goldgq.py GOLD.json WIDTH BOOKNUM [PREVGOLD.json]  (with PREVGOLD: win the previous book first and carry Pip on)
import asyncio,json,sys
from playwright.async_api import async_playwright
G=json.load(open(sys.argv[1])); W=int(sys.argv[2]); BK=sys.argv[3]; CG=json.load(open(sys.argv[4])) if len(sys.argv)>4 else None
INIT="""window.__lcg=null;(()=>{const gv=crypto.getRandomValues.bind(crypto);crypto.getRandomValues=a=>{if(window.__lcg!==null)throw new Error('seeded');return gv(a)};
const mr=Math.random;Math.random=()=>{if(window.__lcg===null)return mr();window.__lcg=(window.__lcg*1103515245+12345)&0x7fffffff;return window.__lcg/0x80000000}})();"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':W,'height':900},reduced_motion='reduce'); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); await pg.add_init_script(INIT)
    await pg.goto('file:///tmp/gt/live/index.html'); await pg.wait_for_timeout(500)
    await pg.evaluate("document.querySelectorAll('details.series').forEach(d=>d.open=true)")
    async def replay(GG, tagx):
      import os
      STOPS=[int(z) for z in os.environ.get('SHOTS','').split(',') if z]
      for i,x in enumerate(GG['acts']):
        if i in STOPS and tagx=='this book': await pg.screenshot(path=f'/tmp/gt/gq{BK}_shot{i}_{W}.png', full_page=True)
        RS={k:v for k,v in GG.get('reseed') or []}
        if i in RS: await pg.evaluate(f"window.__lcg={RS[i]}")
        a,v=x[0],x[1]
        if a in ('qnum','qsecret'):
          sel=f'.guide [data-a="{a}"]'
        else: sel=f'.guide [data-a="{a}"]'+(f'[data-v="{v}"]' if v!='' else ':not([data-v])')
        loc=pg.locator(sel+':not([disabled])')
        if not await loc.count():
          h=await pg.locator('.guide h2').first.inner_text(); print('DIVERGED at',tagx,i,a,v,'on',h); await pg.screenshot(path=f'/tmp/gt/gq{BK}_div_{W}.png'); return False
        if a=='qsecret':
          hh=await pg.locator('.guide h2').first.inner_text()
          if BK=='8':
            import re as _re
            _m=_re.search(r'Section (\d+)',hh); _s=_m.group(1) if _m else ''
            await pg.fill('#qsecret',{'20':'70','58':'75','82':'100','155':'174','178':'190','188':'227'}.get(_s,'227'))
          elif BK=='7':
            await pg.fill('#qsecret','204')
          elif BK=='6':
            import re as _re
            _m=_re.search(r'Section (\d+)',hh); _s=_m.group(1) if _m else ''
            await pg.fill('#qsecret',{'8':'13','21':'24','78':'134'}.get(_s,'13'))
          elif BK=='5':
            import re as _re
            _m=_re.search(r'Section (\d+)',hh); _s=_m.group(1) if _m else ''
            await pg.fill('#qsecret',{'6':'43','106':'88','156':'9','179':'167'}.get(_s,'51'))
          else: await pg.fill('#qsecret','102' if 'Section 101' in hh else '44' if BK=='3' and 'Section 37' in hh else '16' if BK=='3' and 'Section 31' in hh else '61')
        if a=='qnum': await pg.fill('#qnum','61')
        if await pg.locator('.gstep textarea').count(): await pg.fill('.gstep textarea','\n'.join(f'line {j}' for j in range(12)))
        await pg.evaluate("document.querySelectorAll('details.gstat').forEach(d=>d.open=true)")
        await loc.first.evaluate("e=>{const d=e.closest('.dicebtn');if(d)d.dataset.rolled='1'}")
        await loc.first.click(force=True); await pg.wait_for_timeout(30)
      return True
    if CG:
      await pg.click(f'[data-a=play][data-id="gq:{int(BK)-1}"]'); await pg.wait_for_timeout(300)
      await pg.evaluate(f"window.__lcg={CG['seed']}"); await pg.click('[data-a=qnew]'); await pg.wait_for_timeout(100); await pg.click('[data-a=qstart]'); await pg.wait_for_timeout(200)
      ok=await replay(CG,'previous book')
      for k in range(50):
        if await pg.locator('.gover').count(): break
        loc=pg.locator('.gstep [data-a=qchoose], .gstep [data-a=qgoto], .gstep [data-a=qroll]')
        if not await loc.count(): break
        await loc.first.evaluate("e=>{const d=e.closest('.dicebtn');if(d)d.dataset.rolled='1'}"); await loc.first.click(force=True); await pg.wait_for_timeout(40)
      h=await pg.locator('.gover').first.inner_text() if await pg.locator('.gover').count() else ''; print('previous book', ok, h[:90])
      await pg.evaluate("window.__lcg=null"); await pg.click('[data-a=qnext]'); await pg.wait_for_timeout(400)
      await pg.screenshot(path=f'/tmp/gt/gq{BK}_carry_card_{W}.png')
      await pg.evaluate(f"window.__lcg={G['seed']}"); await pg.click('[data-a=qcarry]'); await pg.wait_for_timeout(200); await pg.click('[data-a=qstart]'); await pg.wait_for_timeout(300)
    else:
      await pg.click(f'[data-a=play][data-id="gq:{BK}"]'); await pg.wait_for_timeout(300)
      await pg.evaluate(f"window.__lcg={G['seed']}"); await pg.click('[data-a=qnew]'); await pg.wait_for_timeout(100); await pg.click('[data-a=qstart]'); await pg.wait_for_timeout(300)
    await replay(G,'this book')
    h=await pg.locator('.guide h2').first.inner_text(); print('END',h,'goal',G.get('goal'),'taps',len(G['acts']))
    await pg.screenshot(path=f'/tmp/gt/gq{BK}_gold_end_{W}.png')
    if await pg.locator("[data-a=gtomap]").count():
        await pg.click("[data-a=gtomap]"); await pg.wait_for_timeout(900); await pg.screenshot(path=f"/tmp/gt/gq{BK}_gold_map_{W}.png", full_page=False)
    print('errs',errs); await b.close()
asyncio.run(main())
