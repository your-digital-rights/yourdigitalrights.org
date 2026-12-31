import {test, expect} from '@playwright/test';

// Digital Rite of Passage is promoted on the thank-you page and in the footer,
// for English visitors only.
const THANKS = '/thankyou?requestType=DELETION&regulationType=GDPR&selectedActionName=Email';

test.describe('DROP promotion', () => {
  test('shows the thank-you section and the footer link in English', async ({page}) => {
    await page.goto(THANKS);

    const section = page.locator('#DropPromo');
    await expect(section).toBeVisible();
    await expect(section.locator('h2')).toHaveText('How to guide kids into digital life');

    const cta = section.getByRole('link', {name: 'Read the guide'});
    await expect(cta).toHaveAttribute(
      'href',
      'https://drop.family/?mtm_campaign=ydr&mtm_source=yourdigitalrights&mtm_medium=thankyou'
    );

    // It sits between the donation line and the Privacy Alerts band.
    const order = await page.evaluate(() => {
      const ids = ['ThanksMessageText', 'DropPromo', 'subscribe'];
      const els = ids.map((id) => document.getElementById(id));
      return els[0].compareDocumentPosition(els[1]) & Node.DOCUMENT_POSITION_FOLLOWING &&
        els[1].compareDocumentPosition(els[2]) & Node.DOCUMENT_POSITION_FOLLOWING;
    });
    expect(order).toBeTruthy();

    const footerLink = page.locator('#FooterDropLink');
    await expect(footerLink).toHaveText('Digital Rite of Passage');
    await expect(footerLink).toHaveAttribute(
      'href',
      'https://drop.family/?mtm_campaign=ydr&mtm_source=yourdigitalrights&mtm_medium=footer'
    );
  });

  test('records a click on the thank-you link', async ({page}) => {
    await page.goto(THANKS);
    await page.evaluate(() => {
      document.querySelector('#DropPromo a').addEventListener('click', (e) => e.preventDefault());
    });
    await page.locator('#DropPromo').getByRole('link', {name: 'Read the guide'}).click();
    const events = await page.evaluate(() => window.__ydrTrackedEvents);
    expect(events).toContainEqual(['trackEvent', 'DROP Click', 'DROP From Thank You Component']);
  });

  test('shows neither outside English', async ({page}) => {
    await page.goto('/de' + THANKS);
    await expect(page.locator('#ThanksMessage')).toBeVisible();
    await expect(page.locator('#DropPromo')).toHaveCount(0);
    await expect(page.locator('#FooterDropLink')).toHaveCount(0);
  });

  test('shows the footer link on other English pages', async ({page}) => {
    await page.goto('/about');
    await expect(page.locator('#FooterDropLink')).toBeVisible();
  });
});
