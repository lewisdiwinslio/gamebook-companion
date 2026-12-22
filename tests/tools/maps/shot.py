import asyncio,re,sys
from playwright.async_api import async_playwright
async def m(keys):
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--disable-gpu'])
    for k in keys:
      svg=open(f'/tmp/dm/{k}.full.svg').read(); w,h=map(float,re.search(r'width="([\d.]+)" height="([\d.]+)"',svg).groups())
      pg=await b.new_page(viewport={'width':int(w),'height':int(h)})
      await pg.set_content('<html><body style="margin:0">'+svg+'</body></html>'); await pg.screenshot(path=f'/tmp/dm/{k}.full.png',timeout=60000); await pg.close()
    await b.close()
asyncio.run(m(sys.argv[1:]))
