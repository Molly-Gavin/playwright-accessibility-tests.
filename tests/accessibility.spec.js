// Pull in Playwright's test tools
import { test, expect } from '@playwright/test';

// Pull in the axe accessibility checker
import AxeBuilder from '@axe-core/playwright';

// The two W3C demo pages we are testing.
// BEFORE has accessibility problems on purpose. AFTER is the fixed version.
const BEFORE_HOME = 'https://www.w3.org/WAI/demos/bad/before/home.html';
const AFTER_HOME = 'https://www.w3.org/WAI/demos/bad/after/home.html';

// Only check rules from WCAG 2 levels A and AA.
// Level AA is the standard most companies and laws point to.
const WCAG_TAGS = ['wcag2a', 'wcag2aa'];

// Helper function: opens a page, scans it, and returns the problems found.
// Both tests need this, so we write it once here.
async function scanPage(page, url) {
  await page.goto(url);                          // open the page in the browser
  const results = await new AxeBuilder({ page }) // set up axe on this page
    .withTags(WCAG_TAGS)                         // use only the WCAG rules above
    .analyze();                                  // run the scan
  return results.violations;                     // send back the list of problems
}

// Helper function: prints a short summary of each problem in the terminal
// so you can read what axe found.
function printViolations(label, violations) {
  console.log(`\n${label}: ${violations.length} rule(s) failed`);
  for (const v of violations) {
    // v.id is the rule name, v.impact is how serious it is,
    // v.help is a plain description, and v.nodes are the page elements affected
    console.log(`  [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} element(s))`);
  }
}

// Test 1: The broken page should be caught by the scan.
// This proves the checker actually finds real problems.
test('inaccessible home page has WCAG violations', async ({ page }, testInfo) => {
  const violations = await scanPage(page, BEFORE_HOME);

  printViolations('BEFORE page', violations);

  // Save the full results to the HTML report so they can be reviewed later
  await testInfo.attach('before-violations', {
    body: JSON.stringify(violations, null, 2),
    contentType: 'application/json',
  });

  // We expect at least one problem on the broken page
  expect(violations.length).toBeGreaterThan(0);
});

// Test 2: The fixed page should have no WCAG violations at all.
// If the page ever breaks in the future, this test will catch it.
test('accessible home page has no WCAG violations', async ({ page }, testInfo) => {
  const violations = await scanPage(page, AFTER_HOME);

  printViolations('AFTER page', violations);

  // Save the results to the HTML report, same as Test 1
  await testInfo.attach('after-violations', {
    body: JSON.stringify(violations, null, 2),
    contentType: 'application/json',
  });

  // Expect an empty list. Using toEqual([]) instead of checking the count
  // means that if this ever fails, Playwright prints each problem it found,
  // which makes the failure easier to understand.
  expect(violations).toEqual([]);
});