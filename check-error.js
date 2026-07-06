import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('PAGE ERROR LOG:', msg.text());
    } else {
      console.log('PAGE LOG:', msg.text());
    }
  });
  
  try {
    await page.goto('http://localhost:4173');
    await new Promise(r => setTimeout(r, 2000));
    
    console.log('Clicking admin access btn');
    await page.click('.admin-access-btn');
    
    await new Promise(r => setTimeout(r, 2000));
    const html = await page.evaluate(() => document.body.innerHTML);
    console.log("Admin HTML length:", html.length);
  } catch (e) {
    console.log('Error:', e.message);
  }
  
  await browser.close();
})();
