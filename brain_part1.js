window.COPILOT_BANK = window.COPILOT_BANK || [];

window.COPILOT_BANK.push(
  {
    cat: "SELF INTRO & HYBRID FRAMEWORK",
    q: "Tell me about yourself and walk through your current project experience.",
    keys: "introduce yourself self intro background experience summary project overview yorkshire zalora cerner",
    a: `I am Chintala Vara Prasad, an Automation Test Engineer with over 4 years of experience across Energy & Utilities, E-Commerce, and Healthcare domains. Currently at QualityAI working on Yorkshire Water's Smart Meter Programme, I led the migration of legacy Selenium regression suites to Playwright with TypeScript, using storageState authentication reuse and Dockerized GitHub Actions pipelines. Previously at SubscribeIT Solutions for ZALORA, I maintained a Java, Selenium, Appium, TestNG, and Cucumber BDD hybrid framework with RestAssured API and SQL validation. I also leverage GitHub Copilot and Claude AI daily to speed up test scripting and negative edge-case coverage while reviewing all generated code for reliability.`,
    cross: "Can you walk me through your Hybrid Framework folder structure and execution flow?"
  },
  {
    cat: "HYBRID FRAMEWORK",
    q: "Explain your Hybrid Framework architecture end-to-end.",
    keys: "framework architecture hybrid structure folder flow start act check save baseclass runner",
    a: `In our framework, execution starts from Maven and testng.xml triggering Cucumber TestRunner, where @Before hooks launch a thread-safe ThreadLocal Chrome instance from BaseClass with Log4j2 logging. Gherkin feature files map to Step Definitions that call encapsulated Page Object classes using @FindBy, @FindBys, and @FindAll. For backend validation, we use RestAssured with RequestSpecification and Jackson ObjectMapper POJOs, Apache POI Excel readers for TestNG DataProvider, and JDBC PreparedStatements for SQL checks. Finally, IAnnotationTransformer and IRetryAnalyzer automatically retry flaky failures, @After hooks attach Base64 failure screenshots to ExtentReports, and everything runs inside Docker on GitHub Actions.`,
    cross: "How do you manage WebDriver safely when running tests in parallel?"
  },
  {
    cat: "HYBRID FRAMEWORK",
    q: "How do you handle parallel execution and prevent browser session collisions?",
    keys: "parallel threadlocal static webdriver collision multithreading thread-count methods classes",
    a: `When we configured parallel='methods' in testng.xml, a single static WebDriver reference caused cross-thread session crashes and NoSuchSessionException. To solve that, we wrapped WebDriver inside ThreadLocal<WebDriver> in BaseClass so every execution thread gets its own isolated browser instance. Whenever any Page Object or Hook needs the browser, it calls getDriver(), and in @AfterMethod we explicitly call driver.quit() followed by driver.remove() to prevent memory leaks.`,
    cross: "What challenges did you face when running parallel tests inside Docker?"
  },
  {
    cat: "HYBRID FRAMEWORK",
    q: "How do you handle failed test re-execution manually and automatically?",
    keys: "failed tests rerun retry iretryanalyzer iannotationtransformer testng-failed flaky",
    a: `We handle failed test re-runs in two ways in our framework. Manually after a regression run, we execute testng-failed.xml generated automatically inside the test-output folder so we only re-verify failed scenarios. Automatically during CI execution, we register a listener implementing IAnnotationTransformer in testng.xml, which attaches our IRetryAnalyzer class to every @Test method at runtime to retry transient network or container glitches up to our configured retry limit.`,
    cross: "How do you prevent genuine application bugs from wasting time in retries?"
  },
  {
    cat: "HYBRID FRAMEWORK",
    q: "How did you make your E2E checkout automation idempotent across repeated runs?",
    keys: "idempotent cart leftover data cleanup state repeated runs checkout balance",
    a: `In our e-commerce checkout flow, we noticed that if a test failed mid-way, leftover products remained in the shared test account's server-side cart and broke price assertions on the next run. To make the suite completely idempotent, we added a clearCartIfNotEmpty() cleanup helper inside CartPage right after login. That guarantees every test execution starts from a clean zero-item cart regardless of prior run outcomes.`,
    cross: "How do you manage test data across QA and Staging environments?"
  },
  {
    cat: "HYBRID FRAMEWORK",
    q: "How did you handle third-party Google Vignette ad popups blocking UI clicks?",
    keys: "ad popup vignette overlay intercept doubleclick host-resolver-rules chromeoptions",
    a: `On ad-supported web pages, full-screen Google Vignette iframes intermittently intercepted clicks and caused ElementClickInterceptedException. Instead of writing fragile try-catch popup dismissal logic on every page, we configured --host-resolver-rules in ChromeOptions to map doubleclick and googlesyndication domains to 127.0.0.1. That blocked third-party ad overlays at the browser DNS layer before they could ever render.`,
    cross: "What other ChromeOptions did you configure for headless CI execution?"
  },
  {
    cat: "MANUAL TESTING",
    q: "Explain the Defect Life Cycle and what details you include in a Jira bug report.",
    keys: "defect life cycle bug report jira triage status open closed severity priority",
    a: `When an automated or manual test fails and we verify it is a genuine application issue, we log a ticket in Jira starting in Open or To Do status. We include a clear summary, build version, environment URL, exact step-by-step reproduction steps, expected versus actual behavior, failure screenshots, HAR network logs, and API request/response payloads. Once the developer moves it to Fixed and deploys to QA, we re-verify the fix along with impacted regression scenarios before closing the ticket.`,
    cross: "What is the difference between Severity and Priority with a real project example?"
  },
  {
    cat: "MANUAL TESTING",
    q: "What is the difference between Severity and Priority with real examples?",
    keys: "severity priority high low critical blocker example ecommerce",
    a: `Severity measures how badly a defect impacts the system's functionality, whereas Priority measures how urgently the business needs it fixed. For example, in our ZALORA e-commerce platform, a broken checkout payment gateway is High Severity and High Priority because customers cannot complete orders. On the other hand, a spelling mistake in a promotional banner on the homepage is Low Severity technically, but High Priority before a major sale event.`,
    cross: "What if a bug has High Severity and Low Priority?"
  },
  {
    cat: "MANUAL TESTING",
    q: "What is the difference between Smoke Testing, Sanity Testing, and Regression Testing?",
    keys: "smoke sanity regression build verification deployment difference",
    a: `Smoke testing is a broad, shallow check run immediately after a new build deployment to verify that critical paths like Login, Search, and Checkout work before accepting the build. Sanity testing is a narrow, focused check performed after receiving a specific bug fix or minor change to verify that exact functionality works. Regression testing is a comprehensive suite run before release to verify that recent code changes have not broken existing features.`,
    cross: "Which of these suites do you trigger on every Pull Request vs Nightly builds?"
  },
  {
    cat: "MANUAL TESTING",
    q: "Explain Boundary Value Analysis (BVA) and Equivalence Partitioning with examples.",
    keys: "boundary value analysis bva equivalence partitioning black box test design techniques",
    a: `Equivalence Partitioning divides input data into valid and invalid groups so we only need to test one representative value from each group instead of every possible number. Boundary Value Analysis focuses specifically on the edges of those ranges because most defects occur at boundaries. For example, if a smart meter reading input accepts values from 1 to 1000, we test 0, 1, 2 at the lower boundary and 999, 1000, 1001 at the upper boundary.`,
    cross: "How do you ensure complete requirement coverage before sprint sign-off?"
  },
  {
    cat: "MANUAL TESTING",
    q: "Walk me through STLC (Software Testing Life Cycle) and your Agile Scrum involvement.",
    keys: "stlc sdlc agile scrum sprint ceremonies traceability rtm requirement",
    a: `In our Agile sprints, STLC starts during Sprint Planning and Grooming where we review user stories, clarify acceptance criteria early, and identify edge cases. Next, we design test scenarios mapped to a Requirement Traceability Matrix (RTM), prepare synthetic test data, and automate API contracts first while UI is stabilizing. Once the build is deployed to QA, we execute functional and regression suites, triage defects in Jira, and share a test summary report during sprint sign-off.`,
    cross: "How do you decide which test cases should be automated versus kept manual?"
  },
  {
    cat: "MANUAL TESTING",
    q: "What do you do if a production bug escapes into live without being caught by QA?",
    keys: "production bug leakage escape root cause analysis rca postmortem",
    a: `First, we reproduce the issue in staging and verify the hotfix quickly to unblock production users. Next, we perform a Root Cause Analysis (RCA) to understand why our suite missed it—whether it was a missing edge-case scenario, environment configuration drift, or unmasked production data. Finally, we add an automated regression test covering that exact scenario so the same defect can never escape again.`,
    cross: "How do you prioritize regression test cases when release timelines are tight?"
  },
  {
    cat: "POSTMAN",
    q: "How do you use Variables and Variable Scopes in Postman?",    keys: "postman variables scope global environment collection local precedence data",
    a: `In Postman, we avoid hardcoding base URLs, credentials, or auth tokens by storing environment-specific values like baseUrl in Environment variables and shared headers in Collection variables. When the same variable name exists in multiple scopes, Postman resolves it from narrowest to broadest scope: Local, then Data, then Environment, then Collection, and finally Global. That lets us switch an entire collection from QA to Staging with a single dropdown click.`,
    cross: "How do you pass a dynamic token from a Login API to subsequent requests in Postman?"
  },
  {
    cat: "POSTMAN",
    q: "How do you chain API requests and write assertions in Postman?",
    keys: "postman chaining pm.test pm.environment.set post-response script json token",
    a: `In Postman's Post-response script tab, we parse the JSON response using const res = pm.response.json() and store dynamic fields like access tokens or order IDs via pm.environment.set("token", res.token). Subsequent requests reference {{token}} directly in the Authorization Bearer header. We also write automated checks using pm.test() and pm.expect() to validate status codes, response time SLAs, and JSON field values.`,
    cross: "How do you run Postman collections in CI/CD pipelines?"
  },
  {
    cat: "POSTMAN",
    q: "How do you run Postman collections from the command line or CI/CD?",
    keys: "newman postman cli ci cd collection runner data file csv json",
    a: `We export the Postman collection and environment JSON files and run them from the command line or Jenkins/GitHub Actions using Newman (newman run collection.json -e qa_env.json). When testing multiple data combinations, we pass an external CSV or JSON file using the -d flag and generate HTML reports with newman-reporter-htmlextra.`,
    cross: "When do you prefer RestAssured over Postman in your project?"
  },
  {
    cat: "API & RESTASSURED",
    q: "Why do you use RequestSpecification and Jackson ObjectMapper in RestAssured?",
    keys: "restassured requestspecification jackson objectmapper serialization deserialization pojo",
    a: `We build a reusable RequestSpecification using RequestSpecBuilder to centralize base URI, ContentType.JSON, and Bearer authentication headers across all API tests. Instead of maintaining fragile hardcoded JSON strings, we use Jackson ObjectMapper with Java POJO classes to serialize Java objects into JSON request bodies and deserialize JSON responses back into POJOs for clean TestNG assertions.`,
    cross: "How do you validate dynamic JSON responses when you don't have a POJO?"
  },
  {
    cat: "API & RESTASSURED",
    q: "Difference between queryParam, pathParam, and formParam in RestAssured?",
    keys: "queryparam pathparam formparam restassured url parameters",
    a: `We use pathParam when identifying a specific resource embedded directly in the URL path, such as /api/meters/{meterId}. We use queryParam for filtering, sorting, or searching after the question mark, such as /api/products?search=top. Form parameters (formParam) are used when submitting URL-encoded key-value pairs in traditional HTML form POST requests.`,
    cross: "What is the difference between PUT and PATCH HTTP methods?"
  },
  {
    cat: "API & RESTASSURED",
    q: "Explain common HTTP status codes (400, 401, 403, 404, 409, 500) and how you test negative API scenarios.",
    keys: "status codes 200 201 400 401 403 404 409 500 negative api testing",
    a: `In our negative API suites, we verify 400 Bad Request when sending malformed JSON or missing mandatory fields, 401 Unauthorized when omitting or expiring the Bearer token, and 403 Forbidden when a standard user tries to access an admin endpoint. We also check 404 Not Found for non-existent IDs, 409 Conflict for duplicate resource creation, and verify the backend never leaks stack traces on 500 errors.`,
    cross: "How do you validate JSON Schema structure in RestAssured?"
  }
);

