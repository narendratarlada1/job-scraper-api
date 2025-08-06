const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launchPersistentContext('./linkedin-session', {
    headless: false
  });
  const page = await browser.newPage();
  await page.goto("https://www.linkedin.com/login");
  console.log("Login manually and then close the browser.");
})();
