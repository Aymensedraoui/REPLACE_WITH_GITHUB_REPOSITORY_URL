const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Set viewport to a common desktop size
  await page.setViewportSize({ width: 1440, height: 900 });

  try {
    console.log('Starting visual verification...');
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });

    // Wait for a bit to ensure animations are in a good state for screenshots
    await page.waitForTimeout(2000);

    // Screenshot 1: Hero Section
    console.log('Capturing Hero section...');
    await page.screenshot({ path: 'hero_redesign.png' });

    // Screenshot 2: Products Section
    console.log('Capturing Products section...');
    const productsSection = await page.locator('#products');
    await productsSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000); // Wait for reveal animation
    await productsSection.screenshot({ path: 'products_redesign.png' });

    // Screenshot 3: Story Section
    console.log('Capturing Story section...');
    const storySection = await page.locator('#story');
    await storySection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000); // Wait for reveal animation
    await storySection.screenshot({ path: 'story_redesign.png' });

    // Screenshot 4: Footer Section
    console.log('Capturing Footer section...');
    const footerSection = await page.locator('footer');
    await footerSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
    await footerSection.screenshot({ path: 'footer_redesign.png' });

    console.log('Visual verification complete. Screenshots saved.');
  } catch (error) {
    console.error('Error during visual verification:', error);
  } finally {
    await browser.close();
  }
})();
