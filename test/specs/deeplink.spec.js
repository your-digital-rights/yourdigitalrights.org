import {test, expect} from '@playwright/test';
import {setupPageInDesktopView} from '../pageobjects/page';

test.describe('When I visit an org page', () => {
  test('displays the org name in the page', async ({page}) => {
    const p = await setupPageInDesktopView(page, '/d/slack.com', false);

    await expect(p.companyName).toHaveText('Slack.com');
    await expect(p.heading).toHaveText(
      'Delete your Slack account or request your data.'
    );
  });

  test('tells search engines what the page is about', async ({page}) => {
    await page.goto('/d/slack.com');

    await expect(page).toHaveTitle(/^Delete Your Slack Account or Get a Copy of Your Data/);
    await expect(page.locator('#org-logo img')).toHaveAttribute('alt', 'Slack logo');
    // The host depends on the environment the site was built for, so compare
    // x-default with the English version instead of a fixed address.
    const englishHref = await page
      .locator('link[rel="alternate"][hreflang="en"]')
      .getAttribute('href');
    expect(englishHref).toMatch(/\/d\/slack\.com$/);
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]'))
      .toHaveAttribute('href', englishHref);

    const structuredData = JSON.parse(
      await page.locator('script[type="application/ld+json"]').textContent()
    );
    expect(structuredData['@type']).toBe('WebPage');
    expect(structuredData.about).toMatchObject({
      '@type': 'Organization',
      name: 'Slack',
      url: 'https://slack.com',
    });
  });

  test('puts the whole company description in the page', async ({page}) => {
    await page.goto('/d/slack.com');
    const description = page.locator('#about-org-description');
    const hidden = description.locator('span[hidden]');

    await expect(hidden).toHaveCount(1);
    expect((await hidden.textContent()).length).toBeGreaterThan(0);
    await page.getByRole('button', {name: 'Show more'}).click();
    await expect(description.locator('span[hidden]')).toHaveCount(0);
  });

  // The request count comes from the database, which the GitHub test run cannot
  // reach, so these two are tagged and left out there, like the E2E request test.
  test('shows how many requests an organization has received', {tag: '@database'}, async ({page}) => {
    await page.goto('/d/slack.com');

    await expect(page.locator('#about-detail-text')).toContainText(
      /Requests through YourDigitalRights\s*At least [\d,]+ \(as of [A-Z][a-z]+ \d{4}\)/
    );
  });

  test('shows no count for an organization with few requests', {tag: '@database'}, async ({page}) => {
    await page.goto('/d/google.com');

    await expect(page.locator('#about-detail-text')).toBeVisible();
    await expect(page.locator('#about-detail-text')).not.toContainText('Requests through YourDigitalRights');
  });

  test('links to other organizations in the same industry', async ({page}) => {
    await page.goto('/d/slack.com');
    const links = page.locator('#related-orgs a');

    await expect(links).toHaveCount(8);
    for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
      expect(href).toMatch(/^\/d\/[a-z0-9.-]+$/);
      expect(href).not.toBe('/d/slack.com');
    }
  });

  test('keeps the language in related organization links', async ({page}) => {
    await page.goto('/fr/d/slack.com');

    await expect(page.locator('#related-orgs a').first()).toHaveAttribute('href', /^\/fr\/d\//);
  });

  test('shows no related organizations when the industry is unknown', async ({page}) => {
    await page.goto('/d/spotify.com');

    await expect(page.locator('#about-detail-text')).toBeVisible();
    await expect(page.locator('#related-orgs')).toHaveCount(0);
  });
});
