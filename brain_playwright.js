window.COPILOT_BANK = window.COPILOT_BANK || [];

window.COPILOT_BANK.push(
  {
    cat: "PLAYWRIGHT & TYPESCRIPT",
    q: "Why did you migrate from Selenium to Playwright with TypeScript in your current project?",
    keys: "playwright migration selenium architecture websocket auto-waiting typescript yorkshire",
    a: `In our Yorkshire Water Smart Meter project, legacy Selenium suites suffered from synchronization flakiness, slow execution, and browser driver binary maintenance. Migrating to Playwright with TypeScript solved those issues because Playwright communicates over a single persistent WebSocket connection and performs automatic actionability checks before every click or fill. Combined with native Trace Viewer debugging and user-facing locators like getByRole and getByLabel, we significantly cut both suite runtime and flaky failures.`,
    cross: "How did you eliminate repetitive SSO login delays in Playwright?"
  },
  {
    cat: "PLAYWRIGHT & TYPESCRIPT",
    q: "How does Playwright's architecture (Browser, BrowserContext, Page) enable multi-user testing?",
    keys: "playwright architecture browser browsercontext page multi-user admin customer incognito",
    a: `Playwright separates a single Browser process into isolated BrowserContext sessions—similar to separate incognito profiles with their own cookies and localStorage—and individual Page tabs inside each context. In our project, when verifying an Admin approving a customer's smart meter tariff change, we open two separate BrowserContexts in the same test without launching two browsers, making multi-role E2E validation ultra-fast.`,
    cross: "How do you reuse authentication sessions across tests using storageState?"
  },
  {
    cat: "PLAYWRIGHT & TYPESCRIPT",
    q: "How do you reuse authentication sessions in Playwright using storageState?",
    keys: "storagestate auth json login sso session cookies localstorage global setup token",
    a: `Logging in through SSO before every test added 15 seconds per test across our regression suite. To eliminate that overhead, we configured a global setup project in Playwright that logs in once, saves the browser cookies and localStorage into an auth.json file via page.context().storageState(), and passes storageState: 'auth.json' into playwright.config.ts. Every parallel worker then launches directly into an authenticated session.`,
    cross: "How do you locate dynamic web tables or product cards in Playwright?"
  },
  {
    cat: "PLAYWRIGHT & TYPESCRIPT",
    q: "Rank Playwright's recommended locators and explain how you filter dynamic web tables.",
    keys: "playwright locators getbyrole getbylabel filter hastext table dynamic xpath",
    a: `We avoid brittle XPaths and prioritize Playwright's user-facing locators in order: getByRole(), getByLabel(), getByPlaceholder(), getByText(), and getByTestId(). For dynamic web tables or product cards, instead of writing fragile row-index loops, we locate rows with page.locator('table tr') and chain .filter({ hasText: 'Meter-101' }) to target the exact row and click its action button.`,
    cross: "How do you mock backend 500 errors or abort third-party scripts using page.route()?"
  },
  {
    cat: "PLAYWRIGHT & TYPESCRIPT",
    q: "How do you mock API responses and simulate server errors in Playwright using page.route()?",
    keys: "playwright page.route fulfill abort mock 500 error network intercept",
    a: `To verify how the UI handles backend outages without bringing down our staging environment, we intercept network requests using page.route('**/api/meters', ...). Inside the handler, we call route.fulfill({ status: 500, body: JSON.stringify({ error: 'Unavailable' }) }) to verify that the UI displays a graceful error banner, and we use route.abort() to block slow third-party analytics trackers.`,
    cross: "How do custom fixtures (test.extend) improve your Playwright Page Objects?"
  },
  {
    cat: "PLAYWRIGHT & TYPESCRIPT",
    q: "How do custom fixtures (test.extend) and Trace Viewer work in Playwright?",
    keys: "playwright custom fixtures test.extend trace viewer debugging on-first-retry",
    a: `Instead of instantiating new LoginPage(page) and DashboardPage(page) inside every spec file, we use test.extend() to create custom fixtures that inject pre-initialized Page Objects directly into test parameters. For CI debugging, we set trace: 'on-first-retry' and screenshot: 'only-on-failure' in playwright.config.ts. Whenever a GitHub Actions job fails, we download trace.zip and inspect the exact DOM snapshot, network logs, and console timeline step by step.`,
    cross: "How does Playwright handle Shadow DOM and iframes compared to Selenium?"
  },
  {
    cat: "PLAYWRIGHT & TYPESCRIPT",
    q: "How do you handle iframes, Shadow DOM, new tabs, dialogs, and file downloads in Playwright?",
    keys: "playwright iframe framelocator shadow dom new tab waitforevent dialog upload download",
    a: `Playwright pierces open Shadow DOM automatically with standard locators, and for iframes we use page.frameLocator('#frameId').getByRole(...) without switching contexts. For new tabs, we wrap the click in Promise.all([context.waitForEvent('page'), link.click()]). For JS dialogs, we register page.on('dialog', d => d.accept()), and for uploads/downloads we use setInputFiles() and page.waitForEvent('download').`,
    cross: "How do you perform direct REST API testing inside Playwright?"
  },
  {
    cat: "PLAYWRIGHT & TYPESCRIPT",
    q: "How do you perform direct API testing and Web-First Assertions in Playwright?",
    keys: "playwright api request fixture web-first assertions expect tohavetext polling",
    a: `Playwright includes a built-in APIRequestContext via the request fixture, letting us call await request.post('/api/login', { data: {...} }), assert expect(response.status()).toBe(200), and parse JSON without extra libraries. On the UI side, we use Web-First Assertions like await expect(locator).toHaveText('Success'), which automatically retry and poll until the condition passes rather than failing immediately like generic assertions.`,
    cross: "Why do you use TypeScript instead of plain JavaScript in your Playwright framework?"
  },
  {
    cat: "PLAYWRIGHT & TYPESCRIPT",
    q: "How do TypeScript interfaces, readonly properties, and async/await protect your framework?",
    keys: "typescript interface type readonly private await promise compile time safety",
    a: `TypeScript gives us compile-time type safety and autocomplete across Page Object methods and JSON test data payloads using strongly typed interfaces. Inside Page Objects, we mark locators as readonly private properties so spec files cannot overwrite locators or bypass encapsulated action methods. Because every Playwright command returns a Promise, TypeScript's async/await checks prevent unawaited calls from causing race conditions.`,
    cross: "How do you configure parallel workers and retries in playwright.config.ts?"
  }
);

