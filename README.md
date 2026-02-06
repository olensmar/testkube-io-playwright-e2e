# Testkube.io Playwright E2E Tests

End-to-end tests for the [Testkube](https://testkube.io) marketing site using [Playwright](https://playwright.dev/).

## Getting started

```bash
# install dependencies
npm install

# run tests headless
npx playwright test

# run tests in headed mode
npx playwright test --headed

# open the HTML report
npx playwright show-report
```

Tests are configured in `playwright.config.ts` to use `https://testkube.io` as the base URL and run against Chromium, Firefox, and WebKit.
