window.COPILOT_BANK = window.COPILOT_BANK || [];

window.COPILOT_BANK.push(
  {
    cat: "MANUAL TESTING",
    q: "Explain the Defect Life Cycle and what details you include in a Jira bug report.",
    keys: "defect life cycle bug report jira triage status open closed fixed verified",
    a: `When a test fails and we confirm it is a genuine application defect, we log a ticket in Jira starting in Open status. We include a clear summary, build version, environment URL, step-by-step reproduction steps, expected versus actual behavior, failure screenshots, HAR network logs, and API request/response payloads. Once the developer moves it to Fixed and deploys to QA, we re-verify the fix along with impacted regression scenarios before closing the ticket.`,
    cross: "What is the difference between Severity and Priority with a real project example?"
  },
  {
    cat: "MANUAL TESTING",
    q: "What is the difference between Severity and Priority with real examples?",
    keys: "severity priority high low critical blocker example ecommerce",
    a: `Severity measures how badly a defect impacts the system's functionality, whereas Priority measures how urgently the business needs it fixed. For example, in our ZALORA e-commerce platform, a broken checkout payment gateway is High Severity and High Priority because customers cannot complete orders. On the other hand, a spelling mistake in a promotional banner on the homepage is Low Severity technically, but High Priority before a major sale event.`,
    cross: "Can you give an example of High Severity and Low Priority?"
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
    cat: "MANUAL TESTING",
    q: "How do you decide which test cases to automate versus keep manual?",
    keys: "automation roi candidate manual vs automation criteria selection",
    a: `We prioritize high-ROI candidates for automation: repetitive smoke and regression journeys, data-driven boundary combinations, critical checkout and billing workflows, and backend API or SQL checks. On the other hand, exploratory usability testing, one-off ad-hoc checks, and rapidly changing UI prototypes in early development stay manual until the design stabilizes.`,
    cross: "What is your Definition of Done (DoD) for an automation user story?"
  },
  {
    cat: "MANUAL TESTING",
    q: "What is the difference between Verification and Validation, and Retesting vs Regression?",
    keys: "verification validation retesting regression static dynamic testing",
    a: `Verification is static quality checking—like reviewing requirements, user stories, and pull requests before running code—whereas Validation is dynamic execution of the software against business expectations. Similarly, Retesting verifies that a specific failed test case now passes after a bug fix, while Regression testing checks surrounding modules to confirm the fix didn't introduce side effects.`,
    cross: "How do you handle a scenario where a developer rejects your bug as 'Not Reproducible'?"
  }
);
