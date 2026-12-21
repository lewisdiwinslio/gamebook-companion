import sys,asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for k in sys.argv[1:]:
            pg=await b.new_page(viewport={'width':800,'height':600})
            await pg.goto(f'file:///tmp/mx/{k}.html')
            el=pg.locator('svg').first
            await el.screenshot(path=f'/tmp/mx/{k}.png')
        await b.close()
asyncio.run(main())
