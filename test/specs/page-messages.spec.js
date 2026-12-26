import {test, expect} from '@playwright/test';

// Each page carries only the translations its code can show
// (scripts/build-page-messages.mjs). A message left out of a page's list would
// show in English and log "Missing translation", so every page is opened in a
// translated locale and the log must stay clean. The page data must also stay
// well under the whole catalogue, which made every stored organization page
// about 150 kB.
const PAGES = [
  '/',
  '/about',
  '/donate',
  '/contribute',
  '/privacy',
  '/privacy-alerts',
  '/stats',
  '/thankyou?requestType=DELETION&regulationType=GDPR&selectedActionName=Email',
  '/d/slack.com',
  '/d/add',
];

for (const locale of ['fr', 'th']) {
  for (const path of PAGES) {
    test(`${locale}${path} has every translation it shows and no others`, async ({page}) => {
      const missing = [];
      page.on('console', (message) => {
        if (message.text().includes('Missing translation')) missing.push(message.text());
      });

      // Cloudflare answers this at the edge. Locally nothing does, and the
      // open request would keep the page from ever going quiet.
      await page.route('**/cdn-cgi/trace', (route) => route.fulfill({body: 'loc=FR\n'}));
      await page.goto(`/${locale}${path}`);
      await page.waitForLoadState('networkidle');

      const data = await page.evaluate(() => document.getElementById('__NEXT_DATA__').textContent);
      const messages = JSON.parse(data).props.pageProps.messages;
      expect(Object.keys(messages).length).toBeGreaterThan(0);
      expect(new TextEncoder().encode(JSON.stringify(messages)).length).toBeLessThan(30_000);
      expect(missing).toEqual([]);
    });
  }
}
