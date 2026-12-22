import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1200,'height':900})
    await pg.goto('file:///tmp/gt/live/index.html'); await pg.wait_for_timeout(500)
    await pg.evaluate("document.querySelectorAll('details.series').forEach(d=>d.open=true)")
    await pg.click('[data-a=play][data-id="ff:3"]'); await pg.wait_for_timeout(300)
    await pg.click('[data-a=sgroll]'); await pg.locator('[data-a=sgpotpick]').first.click(); await pg.click('[data-a=sgstart]'); await pg.wait_for_timeout(500)
    await pg.screenshot(path='/tmp/dm/page.png',full_page=True); await b.close()
asyncio.run(main())
