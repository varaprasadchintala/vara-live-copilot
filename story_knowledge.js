
window.MASTER_STORY_TEXT = `
==================================================
SDET MASTER KNOWLEDGE BASE - COMPLETE CAREER PROFILE
==================================================

MY PROFESSIONAL PROFILE:
I work as an SDET / Automation Test Engineer with experience and knowledge across Manual Testing, Java, Selenium WebDriver, TestNG, Cucumber BDD, API Testing, RestAssured, Postman, Playwright with TypeScript, SQL, Docker, Jenkins, GitHub Actions, CI/CD, Agile Scrum, and Automation Framework Development.

My goal is to ensure software quality through functional testing, automation, API validation, database testing, and continuous integration.

==================================================
1. JAVA PROGRAMMING
==================================================

Java is our primary programming language for Selenium automation.

Core Java concepts:
- OOP: Encapsulation, Inheritance, Polymorphism, Abstraction.
- Classes, Objects, Constructors, Methods.
- Method Overloading and Method Overriding.
- Static, Final, This, Super keywords.
- Access Modifiers.
- Interfaces and Abstract Classes.
- Exception Handling: try, catch, finally, throw, throws.
- Checked and Unchecked Exceptions.
- Collections: List, ArrayList, LinkedList, Set, HashSet, TreeSet, Map, HashMap, TreeMap.
- HashMap internal working and equals/hashCode.
- String, StringBuilder, StringBuffer.
- Arrays, Loops, Conditional Statements.
- Java 8: Lambda Expressions, Streams, Functional Interfaces, Optional.
- File Handling and Java I/O.
- Multithreading, Synchronization, ThreadLocal.
- Comparable and Comparator.
- Generics.
- JVM, JRE, JDK, Garbage Collection.

Java coding interview topics:
- Reverse a string.
- Reverse a number.
- Check palindrome.
- Find duplicate characters.
- Find duplicate elements in an array.
- Find missing numbers.
- Find second-largest number.
- Find character frequency.
- Find word frequency.
- Check anagrams.
- Remove duplicates.
- Sort arrays and collections.
- Find prime numbers.
- Fibonacci series.
- Swap two numbers.
- Find maximum and minimum.
- Count vowels and consonants.
- Find first non-repeated character.
- Java Streams coding problems.

==================================================
2. SELENIUM WEBDRIVER AUTOMATION
==================================================

Selenium WebDriver is an open-source browser automation tool that uses the W3C WebDriver protocol to automate real user interactions across Chrome, Edge, and Firefox.

Our Selenium framework uses Maven, Java, Selenium WebDriver, TestNG, Cucumber BDD, and Page Object Model.

Important concepts:
- Selenium Architecture and WebDriver Architecture.
- Locators: ID, Name, ClassName, TagName, LinkText, PartialLinkText, CSS Selector, XPath.
- Relative XPath and Dynamic XPath.
- XPath axes: parent, child, ancestor, descendant, following-sibling, preceding-sibling.
- findElement() vs findElements().
- WebElement methods.
- Dropdowns using Select.
- Alerts, Frames, Windows and Tabs.
- Actions class: Mouse Hover, Drag and Drop, Right Click, Double Click.
- JavaScriptExecutor.
- Screenshots.
- File Upload and Download.
- Browser Options and Desired Capabilities.
- ChromeOptions and EdgeOptions.
- Headless execution.
- PageLoadStrategy.
- Implicit Wait, Explicit Wait, Fluent Wait.
- ExpectedConditions.
- Synchronization and Dynamic Elements.
- StaleElementReferenceException.
- NoSuchElementException.
- ElementClickInterceptedException.
- TimeoutException.
- ElementNotInteractableException.
- WebDriverException.
- Selenium Grid and RemoteWebDriver.
- Parallel Execution.
- ThreadLocal WebDriver.
- Browser Compatibility Testing.

We avoid Thread.sleep() wherever possible and prefer explicit waits.

For stale elements, we locate the element again after DOM refreshes.

==================================================
3. SELENIUM FRAMEWORK ARCHITECTURE
==================================================

Our automation framework follows a Maven-based Hybrid Framework design.

Main components:

1. pom.xml:
   Manages Selenium, TestNG, Cucumber, Apache POI, RestAssured and other dependencies.

2. BaseClass:
   Initializes WebDriver, manages browser setup, common configurations and teardown.

3. ThreadLocal WebDriver:
   Maintains separate browser instances for parallel test execution.

4. Page Object Model:
   Separates locators and page actions from test logic.

5. PageFactory:
   Uses @FindBy, @FindBys and @FindAll for element initialization.

6. Utility Classes:
   Reusable methods for waits, screenshots, dropdowns, browser actions and common operations.

7. Test Classes:
   Contain actual automation test scenarios.

8. TestNG:
   Controls execution, assertions, groups, dependencies and parallel runs.

9. Cucumber:
   Maintains business-readable feature files and step definitions.

10. Test Data:
    Excel files, properties files, JSON and database records.

11. Configuration:
    Environment URLs and non-sensitive settings are stored in config.properties.
    Credentials are managed through secured CI/CD secrets.

12. Logging:
    Log4j2 provides execution logs.

13. Reporting:
    ExtentReports provides execution summaries, screenshots and failure details.

14. Retry Mechanism:
    IRetryAnalyzer handles selected transient failures.

15. CI/CD:
    Jenkins and GitHub Actions execute automation suites.

==================================================
4. TESTNG
==================================================

TestNG is our test execution and orchestration framework.

Important annotations:
- @BeforeSuite
- @AfterSuite
- @BeforeTest
- @AfterTest
- @BeforeClass
- @AfterClass
- @BeforeMethod
- @AfterMethod
- @Test
- @DataProvider
- @Parameters
- @Listeners
- @Factory

Important topics:
- TestNG XML configuration.
- Priority and InvocationCount.
- DependsOnMethods.
- Groups and Group Dependencies.
- Hard Assert and SoftAssert.
- assertAll().
- Data-driven testing.
- Parallel execution.
- ThreadPoolSize.
- RetryAnalyzer.
- IAnnotationTransformer.
- ITestListener.
- Execution order.
- Test reports.
- Cross-browser execution.

We use Hard Assert for critical conditions such as login success and SoftAssert when validating multiple fields on a page.

==================================================
5. CUCUMBER BDD
==================================================

Cucumber implements Behaviour Driven Development.

Gherkin keywords:
- Feature
- Scenario
- Scenario Outline
- Examples
- Given
- When
- Then
- And
- But
- Background

Important topics:
- Feature Files.
- Step Definitions.
- Hooks.
- Tagged Hooks.
- Before and After Hooks.
- Data Tables.
- Scenario Outline.
- Examples.
- Cucumber Runner.
- Glue and Plugin.
- PicoContainer Dependency Injection.
- Sharing State Between Step Definitions.
- Parallel Execution.
- Cucumber Reports.
- BDD Best Practices.

We use tags to execute selected scenarios.
For example, @UI and @API can separate browser-based and API-based scenarios.

PicoContainer helps share scenario-level objects between step definition classes without relying on static variables.

==================================================
6. PLAYWRIGHT WITH TYPESCRIPT
==================================================

We use Playwright with TypeScript for modern web automation.

Playwright supports Chromium, Firefox and WebKit.

Important concepts:
- Playwright Architecture.
- Browser, BrowserContext and Page.
- Locators and Locator Strategies.
- getByRole().
- getByLabel().
- getByText().
- getByPlaceholder().
- CSS and XPath.
- Auto-waiting.
- Assertions using expect().
- page.waitForURL().
- Navigation and Network Events.
- Frames and Popups.
- Multiple Tabs.
- Dialog Handling.
- File Upload and Download.
- Screenshots and Videos.
- Trace Viewer.
- Playwright Fixtures.
- test.extend().
- beforeEach and afterEach.
- beforeAll and afterAll.
- storageState.
- Global Setup and Global Teardown.
- Authentication Reuse.
- Browser Context Isolation.
- Parallel Workers.
- Retries.
- Playwright Configuration.
- Projects and Browser Matrix.
- APIRequestContext.
- API Testing.
- Network Interception using page.route().
- Mocking API Responses.
- Handling Dynamic Web Tables.
- .filter({ hasText: 'value' }).
- CI/CD Integration.
- Debugging with UI Mode and Trace Viewer.

We use storageState to reuse authenticated sessions when appropriate, reducing repeated login operations.

We use user-facing locators such as getByRole and getByLabel to improve test stability.

Custom fixtures help manage reusable Page Objects and test setup.

==================================================
7. API TESTING - POSTMAN
==================================================

Postman is used for manual API exploration, debugging and validation.

Important concepts:
- REST API Fundamentals.
- HTTP and HTTPS.
- GET, POST, PUT, PATCH, DELETE.
- HTTP Status Codes.
- Headers, Query Parameters and Path Parameters.
- Request Body.
- JSON and XML.
- Authentication.
- Basic Auth.
- Bearer Token.
- OAuth 2.0.
- API Keys.
- Environment Variables.
- Collection Variables.
- Pre-request Scripts.
- Post-response Scripts.
- pm.test().
- Chaining API Requests.
- Token Generation and Reuse.
- Collection Runner.
- Newman CLI.
- API Negative Testing.
- Response Validation.
- Schema Validation.
- API Performance Basics.

Common status codes:
200 - OK
201 - Created
204 - No Content
400 - Bad Request
401 - Unauthorized
403 - Forbidden
404 - Not Found
405 - Method Not Allowed
409 - Conflict
415 - Unsupported Media Type
422 - Unprocessable Entity
429 - Too Many Requests
500 - Internal Server Error
502 - Bad Gateway
503 - Service Unavailable

==================================================
8. API AUTOMATION - RESTASSURED
==================================================

RestAssured is used for Java-based REST API automation.

Important concepts:
- given(), when(), then().
- RequestSpecification.
- ResponseSpecification.
- GET, POST, PUT, PATCH, DELETE.
- Headers and Query Parameters.
- Path Parameters.
- Authentication and Authorization.
- Bearer Token.
- OAuth.
- JSON Serialization and Deserialization.
- Jackson ObjectMapper.
- POJO Classes.
- JSON Schema Validation.
- Response Body Validation.
- Status Code Validation.
- Response Time Validation.
- Logging.
- Request and Response Specifications.
- API Chaining.
- Extracting Tokens and IDs.
- Data-driven API Testing.
- Negative API Testing.
- API Automation Framework.
- Integration with TestNG and Maven.
- API Execution in Jenkins.

==================================================
9. SQL AND DATABASE TESTING
==================================================

SQL is used to validate backend data and database integrity.

Important concepts:
- SELECT, INSERT, UPDATE, DELETE.
- WHERE, ORDER BY, GROUP BY, HAVING.
- DISTINCT.
- Aggregate Functions.
- COUNT, SUM, AVG, MIN, MAX.
- INNER JOIN.
- LEFT JOIN.
- RIGHT JOIN.
- FULL OUTER JOIN.
- Self Join.
- Subqueries.
- Nested Queries.
- Primary Key.
- Foreign Key.
- Unique Key.
- Constraints.
- Indexes.
- Views.
- Stored Procedures.
- Transactions.
- COMMIT and ROLLBACK.
- Normalization.
- Database Relationships.
- ACID Properties.
- NULL Handling.
- Duplicate Records.
- Data Integrity.
- JDBC Connectivity.
- PreparedStatement.
- ResultSet.
- SQL Injection Basics.

We use JDBC PreparedStatements to validate application data against database records.

==================================================
10. MANUAL TESTING AND SOFTWARE TESTING
==================================================

Fundamentals:
- SDLC and STLC.
- Requirement Analysis.
- Test Planning.
- Test Scenario Design.
- Test Case Design.
- Test Data Preparation.
- Test Execution.
- Defect Reporting.
- Defect Lifecycle.
- Test Closure.

Testing Types:
- Functional Testing.
- Non-functional Testing.
- Smoke Testing.
- Sanity Testing.
- Regression Testing.
- Retesting.
- Integration Testing.
- System Testing.
- End-to-End Testing.
- UAT.
- Exploratory Testing.
- Compatibility Testing.
- Cross-browser Testing.
- Accessibility Testing.
- Performance Testing.
- Security Testing Basics.
- Negative Testing.
- Positive Testing.

Test Design Techniques:
- Boundary Value Analysis.
- Equivalence Partitioning.
- Decision Table Testing.
- State Transition Testing.
- Error Guessing.
- Pairwise Testing.

Defect Management:
- Severity vs Priority.
- Bug Life Cycle.
- Root Cause Analysis.
- Reproducible Defects.
- Jira Bug Reporting.
- Defect Triage.
- Production Bug Analysis.

==================================================
11. AGILE SCRUM
==================================================

We follow Agile Scrum practices.

Important concepts:
- Agile Manifesto.
- Scrum Framework.
- Sprint Planning.
- Daily Stand-up.
- Sprint Review.
- Sprint Retrospective.
- Backlog Grooming / Refinement.
- Product Backlog.
- Sprint Backlog.
- User Stories.
- Acceptance Criteria.
- Definition of Ready.
- Definition of Done.
- Story Points.
- Velocity.
- Burndown Charts.
- Scrum Master.
- Product Owner.
- Development Team.
- QA Responsibilities.
- Jira Boards.
- Sprint Deliverables.

As an SDET, I participate in requirement discussions, identify test scenarios, automate critical flows, report defects and provide quality feedback during sprint execution.

==================================================
12. DOCKER AND CONTAINERS
==================================================

Docker provides containerized environments for consistent test execution.

Important concepts:
- Docker Architecture.
- Images and Containers.
- Dockerfile.
- Docker Compose.
- Docker Hub.
- Volumes.
- Networks.
- Container Lifecycle.
- Port Mapping.
- Environment Variables.
- Logs.
- Container Debugging.
- Browser Automation in Docker.
- Selenium Grid in Docker.
- Playwright Docker Images.
- Headless Browser Execution.
- Resource Management.
- --shm-size.
- Containerized CI/CD.

We use Docker to execute automation in isolated and reproducible environments.

==================================================
13. JENKINS AND CI/CD
==================================================

Jenkins is used to automate continuous integration and test execution.

Important concepts:
- CI and CD.
- Jenkins Architecture.
- Freestyle Projects.
- Pipeline Jobs.
- Jenkinsfile.
- Declarative Pipeline.
- Scripted Pipeline.
- Pipeline Stages.
- Build Triggers.
- Scheduled Jobs.
- Webhooks.
- Git Integration.
- Maven Integration.
- TestNG Integration.
- Cucumber Reports.
- Environment Variables.
- Credentials Management.
- Build Parameters.
- Artifact Archiving.
- Email Notifications.
- Parallel Stages.
- Failed Build Analysis.
- Jenkins Agents and Nodes.
- Docker Agents.

GitHub Actions:
- Workflows.
- Events.
- Jobs.
- Steps.
- Runners.
- Actions.
- Secrets.
- Matrix Strategy.
- Artifacts.
- Test Reports.
- Pull Request Workflows.

Typical pipeline:
1. Checkout source code.
2. Set up Java or Node.js.
3. Install dependencies.
4. Build the project.
5. Execute automation tests.
6. Generate reports.
7. Publish artifacts.
8. Notify the team.

==================================================
14. GIT AND VERSION CONTROL
==================================================

Important Git commands:
- git clone
- git init
- git status
- git add
- git commit
- git push
- git pull
- git fetch
- git merge
- git rebase
- git checkout
- git switch
- git branch
- git stash
- git log
- git reset
- git revert

Important concepts:
- Branching Strategy.
- Feature Branch.
- Main Branch.
- Pull Requests.
- Merge Conflicts.
- Code Reviews.
- Commit Messages.
- Repository Management.
- GitHub and GitLab.

==================================================
15. FRAMEWORK DESIGN AND ARCHITECTURE
==================================================

Important framework types:
- Data Driven Framework.
- Keyword Driven Framework.
- Hybrid Framework.
- BDD Framework.
- Page Object Model.
- Page Factory.
- Modular Framework.
- Layered Framework.

Framework design topics:
- Reusability.
- Maintainability.
- Scalability.
- Separation of Concerns.
- Configuration Management.
- Test Data Management.
- Logging.
- Reporting.
- Exception Handling.
- Retry Mechanism.
- Parallel Execution.
- Cross-browser Execution.
- Environment Management.
- Secret Management.
- Dependency Management.
- Code Quality.
- Framework Folder Structure.

==================================================
16. REAL-TIME PROJECT SCENARIOS
==================================================

Be prepared to answer real-world questions such as:

- Explain your current project architecture.
- Explain your daily responsibilities.
- How do you automate a new feature?
- How do you handle dynamic elements?
- How do you handle flaky tests?
- How do you debug failed CI builds?
- How do you handle intermittent API failures?
- How do you validate database records?
- How do you handle expired authentication tokens?
- How do you test microservices?
- How do you handle dependent test cases?
- How do you execute tests in parallel?
- How do you handle test data conflicts?
- How do you manage environment-specific configurations?
- How do you handle production defects?
- How do you identify whether a failure is an application bug or automation issue?
- How do you reduce automation execution time?
- How do you decide which test cases to automate?
- How do you handle changing requirements?
- How do you coordinate with developers and product owners?
- How do you handle a critical defect before release?
- How do you explain automation ROI?
- How do you design a framework from scratch?
- How do you handle a large regression suite?

==================================================
17. MICROSERVICES AND ADVANCED API CONCEPTS
==================================================

- Monolithic vs Microservices Architecture.
- Service-to-Service Communication.
- REST and SOAP.
- JSON and XML.
- API Gateway.
- Authentication and Authorization.
- JWT.
- OAuth 2.0.
- Synchronous and Asynchronous Communication.
- Kafka Basics.
- Message Queues.
- Event-driven Architecture.
- Contract Testing.
- Consumer-driven Contract Testing.
- Idempotency.
- Rate Limiting.
- Retry and Timeout.
- Circuit Breaker.
- Correlation IDs.
- Distributed Logging.
- Service Integration Testing.

==================================================
18. PERFORMANCE AND SECURITY TESTING BASICS
==================================================

Performance:
- Load Testing.
- Stress Testing.
- Spike Testing.
- Endurance Testing.
- Scalability.
- Response Time.
- Throughput.
- Concurrent Users.
- Bottleneck Analysis.
- JMeter Basics.

Security:
- Authentication vs Authorization.
- SQL Injection.
- Cross-Site Scripting (XSS).
- CSRF.
- HTTPS.
- Secure Credential Management.
- Role-Based Access Control.
- OWASP Top 10 Basics.
- API Security Testing.

==================================================
19. TYPESCRIPT AND JAVASCRIPT
==================================================

- Variables: let, const, var.
- Data Types.
- Functions.
- Arrow Functions.
- Objects and Arrays.
- Array Methods: map, filter, reduce, find.
- Destructuring.
- Spread and Rest Operators.
- Promises.
- Async and Await.
- Exception Handling.
- Classes and Objects.
- Interfaces.
- Types and Enums.
- Generics.
- Type Assertions.
- Modules and Imports.
- npm and package.json.
- Node.js Basics.
- TypeScript in Playwright.

==================================================
20. TROUBLESHOOTING AND DEBUGGING
==================================================

Selenium:
- Browser version mismatch.
- Driver issues.
- Element not found.
- Stale element.
- Timeout failures.
- Click interception.
- Frame switching problems.
- Parallel execution conflicts.

Playwright:
- Locator timeout.
- Strict mode violation.
- Authentication failures.
- Network failures.
- Flaky tests.
- Browser launch failures.
- Trace Viewer analysis.

API:
- 401 Unauthorized.
- 403 Forbidden.
- 404 Not Found.
- 429 Rate Limit.
- 500 Server Error.
- Invalid JSON.
- Token expiration.
- Environment mismatch.
- Connection timeout.

CI/CD:
- Dependency failures.
- Build failures.
- Environment variables.
- Missing secrets.
- Docker memory issues.
- Browser installation failures.
- Test report failures.

==================================================
21. COMMUNICATION AND LEADERSHIP
==================================================

Interview scenarios:
- How do you handle disagreements with developers?
- How do you prioritize testing under tight deadlines?
- How do you handle multiple tasks?
- How do you mentor junior testers?
- How do you communicate critical bugs?
- How do you estimate automation effort?
- How do you manage sprint commitments?
- How do you handle changing acceptance criteria?
- How do you present test execution results?
- How do you take ownership of quality?

Use the STAR method:
Situation, Task, Action, Result.

==================================================
22. IMPORTANT INTERVIEW RULES
==================================================

Always understand the actual question before answering.

For technical questions:
- Explain the concept.
- Explain why it is used.
- Explain how it works.
- Give a practical example.
- Connect it to SDET automation when relevant.

For coding questions:
- Provide working code.
- Explain the approach.
- Explain important lines.
- Include time and space complexity when relevant.
- Mention edge cases.

For scenario questions:
- Explain the problem.
- Explain investigation steps.
- Explain the solution.
- Explain validation.
- Explain prevention.

For project questions:
- Use a natural first-person interview response.
- Explain architecture, responsibilities and practical implementation.
- Do not invent tools or project details that are not established.

For comparison questions:
- Explain both concepts.
- Highlight key differences.
- Give a practical use case.

For follow-up questions:
- Maintain context from previous answers.
- Do not restart the explanation unnecessarily.

END OF SDET MASTER KNOWLEDGE BASE.
`;
