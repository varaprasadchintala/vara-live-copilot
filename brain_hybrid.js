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
    cat: "HYBRID FRAMEWORK",
    q: "How do you leverage GitHub Copilot and Claude AI in your daily automation work?",
    keys: "copilot claude ai tools prompt engineering edge cases boilerplate refactoring",
    a: `In our daily workflow, we use GitHub Copilot inside IntelliJ and VS Code to accelerate repetitive Page Object methods, POJO getters, and boilerplate test scripts. We also use Claude AI to analyze user stories and generate negative and boundary edge-case scenarios that might otherwise be missed. However, we never blindly copy AI output—we always review, debug, and validate every locator and assertion locally before raising a pull request.`,
    cross: "How do you keep sensitive credentials and PII out of Git and AI prompts?"
  },
  {
    cat: "HYBRID FRAMEWORK",
    q: "How do you manage environment configurations, secrets, and structured logging?",
    keys: "config properties secrets log4j2 slf4j extent reports base64 screenshot",
    a: `We externalize browser type, base URLs, and timeouts into config.properties locally while overriding sensitive credentials via GitHub Secrets using System.getenv() in CI. For logging, we configured Log4j2 with slf4j2-impl to write timestamped, thread-tagged logs to both the console and logs/automation.log. On failures, our @After hook captures Base64 screenshots and embeds them directly into ExtentReports so the HTML report stays completely self-contained.`,
    cross: "How did you organize src/main/java versus src/test/java in your Maven project?"
  }
);
