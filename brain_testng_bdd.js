window.COPILOT_BANK = window.COPILOT_BANK || [];

window.COPILOT_BANK.push(
  {
    cat: "TESTNG",
    q: "Explain the complete TestNG annotation hierarchy, priority, and dependsOnMethods.",
    keys: "testng annotations hierarchy beforesuite priority negative dependsonmethods skip",
    a: `TestNG executes annotations in strict top-down order: @BeforeSuite, @BeforeTest, @BeforeClass, @BeforeMethod, @Test, followed by @AfterMethod, @AfterClass, @AfterTest, and @AfterSuite. Within @Test methods, TestNG runs lowest integer priority first—so priority = -1 runs before default priority = 0—and runs ties alphabetically. We use dependsOnMethods for dependent flows like checkout depending on login so that if login fails, TestNG cleanly marks checkout as SKIPPED instead of running it unnecessarily.`,
    cross: "Difference between Hard Assert and Soft Assert in TestNG?"
  },
  {
    cat: "TESTNG",
    q: "What is the difference between Hard Assert and Soft Assert in TestNG?",
    keys: "hard assert soft assert softassert assertall verification validation",
    a: `Hard Assert using TestNG's Assert class stops test execution immediately as soon as an assertion fails, which we use for critical blockers like verifying a successful login or 200 API status code. Soft Assert using the SoftAssert class records all assertion mismatches without halting the test and reports every failure together at the end when we call softAssert.assertAll(). We use SoftAssert when validating multiple UI labels, prices, and fields on a single order summary page.`,
    cross: "How do you pass bulk Excel data into a TestNG test?"
  },
  {
    cat: "TESTNG",
    q: "How do you implement Data-Driven Testing with Excel and @DataProvider?",
    keys: "data-driven excel apache poi dataformatter dataprovider 2d object array",
    a: `We store multi-row test data sets inside .xlsx Excel sheets under src/test/resources/testdata and read them using an Apache POI utility. Inside the reader, we use POI's DataFormatter so numeric and date cells are converted cleanly to Strings without throwing IllegalStateException. That utility returns a 2D Object[][] array to a TestNG @DataProvider method, which feeds each row into a single @Test method.`,
    cross: "How do you run @DataProvider rows in parallel?"
  },
  {
    cat: "TESTNG",
    q: "Difference between parallel='methods', parallel='classes', and parallel='tests' in testng.xml?",
    keys: "testng parallel methods classes tests thread-count cross browser xml",
    a: `In testng.xml, parallel='methods' runs every @Test method concurrently in its own thread, giving the fastest overall execution. parallel='classes' runs different test classes in parallel while keeping methods inside each class sequential. parallel='tests' runs each XML <test> block in a separate thread, which we use when running the same regression suite across Chrome and Edge simultaneously.`,
    cross: "Difference between @Parameters in testng.xml and @DataProvider?"
  },
  {
    cat: "TESTNG",
    q: "Difference between @Parameters, invocationCount, and SkipException in TestNG?",
    keys: "parameters invocationcount threadpoolsize skipexception enabled false runtime skip",
    a: `@Parameters injects single environment settings like browser='chrome' or env='qa' from testng.xml into @BeforeMethod, whereas @DataProvider supplies multi-row test data sets. invocationCount = 5 repeats the exact same test method 5 times to verify stability, optionally paired with threadPoolSize = 3. To skip a test conditionally at runtime—such as when a feature flag is off—we throw new SkipException() so TestNG marks it SKIPPED cleanly.`,
    cross: "How do you register Listeners in TestNG vs Maven?"
  },
  {
    cat: "TESTNG",
    q: "Difference between ITestListener and IAnnotationTransformer in TestNG?",
    keys: "itestlistener iannotationtransformer listeners ontestfailure extent report retry",
    a: `ITestListener hooks into test lifecycle events like onTestStart, onTestFailure—where we capture failure screenshots for ExtentReports—and onFinish. IAnnotationTransformer modifies @Test annotations dynamically at runtime before execution starts. We register IAnnotationTransformer in testng.xml under <listeners> so it automatically attaches our IRetryAnalyzer class to every test without manually adding retryAnalyzer to hundreds of @Test annotations.`,
    cross: "How does Cucumber integrate with TestNG in your framework?"
  },
  {
    cat: "CUCUMBER BDD",
    q: "What is the difference between Scenario, Scenario Outline, DataTable, and Background in Cucumber?",
    keys: "cucumber scenario outline examples datatable background gherkin feature file",
    a: `A Scenario runs once with a single fixed set of Gherkin steps, whereas a Scenario Outline runs end-to-end multiple times—once for every data row listed in its Examples table. A DataTable passes tabular data into a single step, such as filling a multi-field registration form within one browser session. Background holds common business steps at the top of a .feature file—like navigating to the login page—that automatically run before every scenario in that file.`,
    cross: "How do Cucumber Hooks differ from Background?"
  },
  {
    cat: "CUCUMBER BDD",
    q: "Explain Cucumber Hooks, Tagged Hooks, and Hook Execution Order.",
    keys: "cucumber hooks before after tagged hooks order ascending descending screenshot",
    a: `Cucumber Hooks (@Before and @After) handle technical setup and teardown in Java, such as launching Chrome before scenarios and capturing failure screenshots when scenario.isFailed() is true. We use Tagged Hooks like @Before("@UI") so our @API scenarios skip launching a browser completely and execute in milliseconds. When multiple hooks exist, @Before runs in ascending order (0 then 1), whereas @After runs in descending order (1 then 0) so screenshots are captured before quitting the browser.`,
    cross: "How do you share state or variables across multiple Step Definition classes?"
  },
  {
    cat: "CUCUMBER BDD",
    q: "How do you share state across Step Definitions using PicoContainer, and how do you pass tags via Maven CLI?",
    keys: "picocontainer dependency injection shared context dryrun cucumberoptions tags cli",
    a: `When step definitions are split across LoginSteps, CartSteps, and CheckoutSteps, we use cucumber-picocontainer dependency injection to pass a shared TestContext object (holding order IDs or API tokens) into each class constructor without static variables. In @CucumberOptions, we use dryRun = true to verify missing step bindings without launching Chrome, and in CI we override tags dynamically using mvn test -Dcucumber.filter.tags='@Smoke and not @WIP'.`,
    cross: "How do you run Cucumber scenarios in parallel with TestNG?"
  },
  {
    cat: "CUCUMBER BDD",
    q: "How do you execute Cucumber scenarios in parallel with TestNG and write declarative Gherkin?",
    keys: "cucumber parallel abstracttest测试cucumbertests scenarios declarative imperative gherkin",
    a: `To run Cucumber scenarios concurrently, our TestRunner extends AbstractTestNGCucumberTests and overrides the scenarios() DataProvider method with @DataProvider(parallel = true), backed by ThreadLocal<WebDriver>. We also write declarative Gherkin focused on business outcomes—like 'When the user completes checkout with a valid card'—rather than imperative UI clicks so feature files stay clean and resilient to UI changes.`,
    cross: "Why did you migrate from Selenium + Cucumber to Playwright in your current project?"
  }
);
