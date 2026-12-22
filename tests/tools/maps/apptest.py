import asyncio,json,random,sys
from playwright.async_api import async_playwright
keys=sys.argv[2:]; W=int(sys.argv[1])
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':W,'height':900}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///tmp/gt/live/index.html'); await pg.wait_for_timeout(600)
    for k in keys:
      S=json.load(open(f'/tmp/dm/{k}.spec.json')); out={}
      for a,c in S['edges']: out.setdefault(a,[]).append(c)
      random.seed(7); cur='start' if 'start' in S['sections'] else S['sections'][0]; n={cur:{'v':1,'notes':[]}}; e={}
      for i in range(60):
        nx=out.get(cur)
        if not nx: break
        t=random.choice(nx); e[cur+'>'+t]=1; cur=t; n[cur]={'v':1,'notes':[]}
      c={'maps':{k:{'n':n,'e':e}},'g':{'sec':cur,'book':k}}
      html=await pg.evaluate("([c,k])=>window.__mapView(c,k)",[c,k])
      await pg.evaluate("(h)=>{document.body.innerHTML='<div id=t style=\"padding:8px\">'+h+'</div>'; for(const m of document.querySelectorAll('.gmapsvg[data-cx]')){m.scrollLeft=Math.max(0,+m.dataset.cx-m.clientWidth/2); m.scrollTop=Math.max(0,+m.dataset.cy-m.clientHeight/2);} }",html)
      await pg.wait_for_timeout(200)
      svg=await pg.evaluate("()=>{const s=document.querySelector('.gmapsvg svg');return s?s.outerHTML:''}"); open(f'/tmp/dm/app_{k}.svg','w').write(svg)
      el=pg.locator('.gmapsvg').first
      if await el.count(): await el.screenshot(path=f'/tmp/dm/app_{k}_{W}.png')
      print(k,'visited',len(n),'html',len(html),'shown', await pg.locator('.gmapsvg').count())
    print('errs',errs); await b.close()
asyncio.run(main())
