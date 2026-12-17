# Playwright Accessibility Tests: W3C Before and After Demo

![Playwright Tests](https://github.com/Molly-Gavin/playwright-accessibility-tests/actions/workflows/playwright.yml/badge.svg)

Automated accessibility tests using Playwright and axe-core. The tests scan two pages from the W3C Web Accessibility Initiative's Before and After Demo: an inaccessible home page and a fixed version of the same page. Both are checked against WCAG 2 Level A and AA rules. The tests run automatically on GitHub Actions every time code is pushed.

## What Is Tested

| Test | What It Checks |
|------|----------------|
| Inaccessible page has violations | The scan finds WCAG problems on the broken page, which confirms the checker is working |
| Fixed page has no violations | The repaired page passes every WCAG 2 Level A and AA rule that axe-core checks |

## Findings

**Inaccessible page: 5 rules failed**

| Severity | Rule | Problem | Elements | Who Is Affected |
|----------|------|---------|----------|-----------------|
| Critical | image-alt | Images have no alternative text | 33 | Screen reader users hear nothing useful about the images |
| Critical | select-name | A dropdown menu has no accessible name | 1 | Screen reader users can't tell what the dropdown is for |
| Serious | link-name | Links have no readable text | 7 | Screen reader users hear "link" with no idea where it goes |
| Serious | color-contrast | Text color is too close to the background color | 2 | Users with low vision may not be able to read the text |
| Serious | html-has-lang | The page does not declare its language | 1 | Screen readers may read the text with the wrong pronunciation |

**Fixed page: 0 rules failed**

The repaired page passed every WCAG 2 Level A and AA rule that axe-core checks.

## Limits of Automated Testing

Automated scans catch only some accessibility problems. They can tell whether an image has alternative text, but not whether that text describes the image well. They also can't judge keyboard flow, focus order, or whether content makes sense when read aloud. A full accessibility review also needs manual testing with a keyboard and a screen reader.

## Tools

- Playwright
- axe-core (@axe-core/playwright)
- JavaScript
- Node.js
- GitHub Actions (continuous integration)

## How to Run

1. Clone this repository
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Run the tests:
   ```bash
   npx playwright test
   ```
4. View the HTML report, which includes the full scan results:
   ```bash
   npx playwright show-report
   ```