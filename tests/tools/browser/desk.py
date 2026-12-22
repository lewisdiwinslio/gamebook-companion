import asyncio,random,sys,json
from playwright.async_api import async_playwright
N=int(sys.argv[1]);PDFF=sys.argv[5] if len(sys.argv)>5 else ''; BOOK=sys.argv[2]; EDS=sys.argv[3].split(',') if len(sys.argv)>3 else ['1','5','7','d']; W=int(sys.argv[4]) if len(sys.argv)>4 else 1100
async def setup(pg,ed):
    for guard in range(30):
        if await pg.locator('[data-a=gstart]').count(): return True
        if await pg.locator('[data-a=sued]').count():
            await pg.click(f'[data-a=sued][data-v="{ed}"]')
            k=pg.locator('[data-a=sukin]')
            if await k.count() and random.random()<.5: await k.nth(random.randrange(await k.count())).click()
        if await pg.locator('[data-a=surollall]').count(): await pg.click('[data-a=surollall]')
        elif await pg.locator('[data-a=surollone]').count(): await pg.click('[data-a=surollone]'); continue
        t=pg.locator('[data-a=sutype]')
        if await t.count():
            await t.nth(random.randrange(await t.count())).click()
            sp=pg.locator('[data-a=suspell]:not([disabled])')
            if await sp.count() and random.random()<.7: await sp.nth(random.randrange(await sp.count())).click()
        if await pg.locator('[data-a=sukit]').count() and random.random()<.85: await pg.click('[data-a=sukit]')
        kit=pg.locator('[data-a=sukit2]:not([disabled])')
        if await kit.count() and random.random()<.7: await kit.nth(0).click()
        if await pg.locator('[data-a=sunext]').count(): await pg.click('[data-a=sunext]')
        elif await pg.locator('[data-a=gstart]').count(): return True
    return False
async def run(b,seed,out):
    random.seed(seed); ed=EDS[seed%len(EDS)]
    ctx=await b.new_context(viewport={'width':W,'height':900}); pg=await ctx.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append('JS '+str(e)));pg.on('console',lambda m:m.type=='error' and 'ERR_TUNNEL' not in m.text and 'Failed to load' not in m.text and errs.append('CON '+m.text))
    async def rt(route):
        n=route.request.url.split('/')[-1]
        await route.fulfill(path='/tmp/pdfjs/node_modules/pdfjs-dist/build/'+n, content_type='application/javascript')
    await pg.route('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/**', rt)
    await pg.goto('file:///tmp/gt/site/index.html');await pg.wait_for_timeout(250)
    await pg.evaluate("document.querySelectorAll('details.series').forEach(d=>d.open=true)")
    await pg.click(f'[data-a=play][data-id="{BOOK}"]'); await pg.wait_for_timeout(150)
    for _ in range(2):
        if await pg.locator('[data-a=gnew]').count(): await pg.click('[data-a=gnew]'); await pg.wait_for_timeout(100)
    ok=await setup(pg,ed)
    if not ok:
        acts=await pg.evaluate("()=>[...document.querySelectorAll('.guide button')].map(b=>b.dataset.a+':'+(b.dataset.v||'')+(b.disabled?'(x)':''))")
        print('SETUP FAIL',seed,ed,(await pg.locator('.sudots').inner_text()).replace('\n',' ') if await pg.locator('.sudots').count() else '-',acts[:20], errs)
        await pg.screenshot(path=f'/tmp/gt/fail{seed}.png',full_page=True); await ctx.close(); return
    hero=await pg.evaluate("()=>{const S=JSON.parse(localStorage.getItem('gamebook-companion.v1'));const c=S.chars.find(x=>x.id===S.cur);return {ed:c.ed,kin:c.kin,type:c.type,lvl:c.lvl,at:c.at,spells:c.spells,wpn:c.wpn&&c.wpn.n}}")
    if hero['ed']!=ed: errs.append('ed mismatch '+str(hero['ed']))
    await pg.click('[data-a=gstart]')
    try:
        inp=pg.locator('.pagepn input[type=file]').last
        await inp.set_input_files(PDFF); await pg.wait_for_timeout(2500)
    except Exception as e: errs.append('PDF '+str(e)[:80])
    await pg.screenshot(path=f'/tmp/gt/deskstart{seed}.png')
    steps=0;bad=set();secs=[]
    while steps<600:
        txt=await pg.locator('.guide').inner_text()
        for w in ['undefined','NaN','null','[object','Infinity']:
            if w in txt: bad.add(w)
        if await pg.locator('.gover').count(): break
        if await pg.locator('.bcard').count() and steps>3:
            await pg.wait_for_timeout(900); await pg.screenshot(path=f'/tmp/gt/desk{seed}.png'); await pg.screenshot(path=f'/tmp/gt/deskF{seed}.png',full_page=True); break
        st=await pg.evaluate("()=>{const S=JSON.parse(localStorage.getItem('gamebook-companion.v1'));const c=S.chars.find(x=>x.id===S.cur);return {sec:c.g&&c.g.sec}}")
        secs.append(st['sec'])
        btns=pg.locator('.gstep button:not([disabled])')
        n=await btns.count()
        if n==0: errs.append('stuck at '+str(st['sec'])); break
        await pg.evaluate("document.querySelectorAll('.dicebtn').forEach(b=>b.dataset.rolled=1)")
        await btns.nth(random.randrange(n)).click(); steps+=1
    res=(await pg.locator('.gover').all_inner_texts())[:1]
    log=await pg.evaluate("()=>{const S=JSON.parse(localStorage.getItem('gamebook-companion.v1'));const c=S.chars.find(x=>x.id===S.cur);return c.g?c.g.log.slice(0,60):[]}")
    if steps>=600: errs.append('loop? last '+str(secs[-6:]))
    out.append(dict(seed=seed,ed=ed,hero=hero,steps=steps,res=[r[:90] for r in res],errs=errs[:4],bad=sorted(bad),secs=secs,log=log))
    await ctx.close()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();out=[]
        for s in range(N): await run(b,s,out)
        json.dump(out,open('/tmp/gt/r5.json','w'))
        from collections import Counter
        for r in out:
            if r['errs'] or r['bad']: print(r['seed'],r['ed'],r['errs'],r['bad'],r['secs'][-4:])
        print('by ed', Counter((r['ed'],'out' if r['res'] and 'out' in r['res'][0] else 'end') for r in out))
        await b.close()
asyncio.run(main())
