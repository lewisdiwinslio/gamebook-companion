import asyncio,sys
from playwright.async_api import async_playwright
G="/tmp/out4/Gamebooks/"
FILES=[G+"1 Tunnels and Trolls/1 Classic solos/Pocket Adventure 1 - Goblin Lake.pdf",G+"2 Fighting Fantasy/05 - City of Thieves.pdf",G+"3 Sorcery/01 - The Shamutanti Hills.pdf"]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':1440,'height':900}); pg=await ctx.new_page()
        errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
        async def rt(route):
            n=route.request.url.split('/')[-1]; await route.fulfill(path='/tmp/pdfjs/node_modules/pdfjs-dist/build/'+n, content_type='application/javascript')
        await pg.route('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/**', rt)
        await pg.goto('file:///tmp/gt/site/index.html'); await pg.wait_for_timeout(400)
        inp=pg.locator('#link-files')
        await inp.set_input_files(FILES); await pg.wait_for_timeout(3000)
        await pg.evaluate("document.querySelectorAll('details.series').forEach(d=>d.open=true)")
        for i,bid in enumerate(sys.argv[1:]):
            await pg.click(f'[data-a=play][data-id="{bid}"]'); await pg.wait_for_timeout(300)
            for _ in range(2):
                if await pg.locator('[data-a=gnew]').count(): await pg.click('[data-a=gnew]'); await pg.wait_for_timeout(200)
            await pg.wait_for_timeout(2500)
            await pg.screenshot(path=f'/tmp/gt/cov{i}.png')
            await pg.click('[data-a=lib]') if await pg.locator('[data-a=lib]').count() else None
            await pg.goto('file:///tmp/gt/site/index.html'); await pg.wait_for_timeout(400); await pg.evaluate("document.querySelectorAll('details.series').forEach(d=>d.open=true)")
        print('errs',errs)
        await b.close()
asyncio.run(main())
