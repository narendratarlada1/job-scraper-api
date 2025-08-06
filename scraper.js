const { chromium } = require('playwright');

async function scrapeLinkedIn() {
  const browser = await chromium.launchPersistentContext('./linkedin-session', { headless: true });
  const page = await browser.newPage();
  await page.goto("https://www.linkedin.com/jobs/search/?keywords=selenium%20java%20automation%20tester&location=India&f_TPR=r86400");
  const jobs = await page.$$eval('.jobs-search-results__list li', cards => {
    return cards.slice(0, 10).map(card => {
      const title = card.querySelector('h3')?.innerText.trim();
      const company = card.querySelector('.base-search-card__subtitle')?.innerText.trim();
      const link = card.querySelector('a')?.href;
      const location = card.querySelector('.job-search-card__location')?.innerText.trim();
      return { title, company, link, location };
    });
  });
  await browser.close();
  return jobs;
}

async function scrapeNaukri() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto("https://www.naukri.com/selenium-java-automation-tester-jobs?k=selenium%20java%20automation%20tester&experience=3&sort=recency");
  const jobs = await page.$$eval('article.jobTuple', cards => {
    return cards.slice(0, 10).map(card => {
      const title = card.querySelector('a.title')?.innerText.trim();
      const company = card.querySelector('.companyInfo .comp-name')?.innerText.trim();
      const link = card.querySelector('a.title')?.href;
      const location = card.querySelector('.location')?.innerText.trim();
      return { title, company, link, location };
    });
  });
  await browser.close();
  return jobs;
}

module.exports = { scrapeLinkedIn, scrapeNaukri };
