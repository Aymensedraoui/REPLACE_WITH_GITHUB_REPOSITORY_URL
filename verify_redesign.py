import asyncio
from playwright.async_api import async_playwright

async def verify():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={'width': 1920, 'height': 1080})

        try:
            await page.goto('http://localhost:5173', wait_until='networkidle')

            # Hero
            await page.screenshot(path='hero_redesign.png')

            # Products
            await page.locator('#collections').scroll_into_view_if_needed()
            await asyncio.sleep(1)
            await page.screenshot(path='products_redesign.png')

            # Story
            await page.locator('#histoire').scroll_into_view_if_needed()
            await asyncio.sleep(1)
            await page.screenshot(path='story_redesign.png')

            # Footer
            await page.locator('footer').scroll_into_view_if_needed()
            await asyncio.sleep(1)
            await page.screenshot(path='footer_redesign.png')

            print("Screenshots saved successfully.")
        except Exception as e:
            print(f"Error: {e}")
        finally:
            await browser.close()

if __name__ == '__main__':
    asyncio.run(verify())
