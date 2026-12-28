window.COPILOT_BANK = window.COPILOT_BANK || [];

window.COPILOT_BANK.push(
  {
    cat: "CORE JAVA",
    q: "Where did you apply OOPs concepts (Inheritance, Encapsulation, Polymorphism, Abstraction) in your framework?",
    keys: "oops encapsulation inheritance polymorphism abstraction overloading overriding interface",
    a: `In our framework, we used Inheritance by having all Test classes extend BaseClass to reuse initDriver() and quitDriver(). We applied Encapsulation in our Page Objects and API POJOs by keeping WebElements and fields private and exposing public action and getter methods. We used Compile-Time Polymorphism via overloaded initDriver() methods, Runtime Polymorphism by overriding TestNG/Cucumber hooks, and Abstraction using WebDriver, ITestListener, and IRetryAnalyzer interfaces.`,
    cross: "Difference between ArrayList, HashSet, and HashMap with framework examples?"
  },
  {
    cat: "CORE JAVA",
    q: "Difference between ArrayList, HashSet, and HashMap, and how HashMap works internally?",
    keys: "collections arraylist linkedlist hashset treeset hashmap hashtable internal working hashcode",
    a: `ArrayList preserves insertion order and allows duplicates with fast O(1) index access, which we use to store web table rows or API response lists. HashSet enforces uniqueness with no order—ideal for filtering duplicates and managing driver.getWindowHandles(). HashMap stores key-value pairs using hashCode() to compute bucket indices, handling collisions via a LinkedList that converts into a balanced Red-Black Tree in Java 8+ once a bucket exceeds 8 nodes.`,
    cross: "Difference between String, StringBuilder, and StringBuffer, and == vs .equals()?"
  },
  {
    cat: "CORE JAVA",
    q: "Difference between String, StringBuilder, StringBuffer, and == vs .equals()?",
    keys: "string stringbuilder stringbuffer immutable mutable equals double equals operator",
    a: `String is immutable and cached in the String Constant Pool, so every modification creates a new heap object. StringBuilder is mutable and non-synchronized—making it fastest for building dynamic SQL queries or JSON payloads—whereas StringBuffer is mutable and thread-safe. For comparisons, == checks whether two references point to the exact same memory address, while .equals() compares actual string content.`,
    cross: "Difference between Checked and Unchecked Exceptions, and final, finally, finalize()?"
  },
  {
    cat: "CORE JAVA",
    q: "Difference between Checked vs Unchecked Exceptions, throw vs throws, and final/finally/finalize?",
    keys: "exception checked unchecked throw throws final finally finalize try-with-resources",
    a: `Checked exceptions like IOException and SQLException are enforced at compile time when reading config.properties or running JDBC queries, while Unchecked exceptions extend RuntimeException—such as NoSuchElementException or StaleElementReferenceException—occurring at runtime. We use throw inside a method to raise an explicit exception and throws in the method signature to declare propagation. Similarly, final restricts variables/methods/classes, finally runs cleanup blocks (or try-with-resources for AutoCloseable streams), and finalize() is a deprecated GC hook.`,
    cross: "How do you validate backend database records using JDBC and SQL?"
  },
  {
    cat: "SQL & DATABASE",
    q: "How do you validate backend database records in Java and difference between INNER JOIN and LEFT JOIN?",
    keys: "sql jdbc preparedstatement inner join left join database validation integrity",
    a: `After placing an order or updating smart meter telemetry via UI or API, we connect to MySQL using Java JDBC DriverManager.getConnection() and execute a parameterized PreparedStatement—which prevents SQL injection and pre-compiles the query—to verify the status and totals in the ResultSet. When joining tables, INNER JOIN returns only rows with matching keys in both tables, whereas LEFT JOIN returns all rows from the left table even when no matching right record exists, showing NULL for unmatched columns.`,
    cross: "How do you find duplicate records or the 2nd highest amount in SQL?"
  },
  {
    cat: "SQL & DATABASE",
    q: "How do you find duplicate rows, 2nd highest value, and difference between DELETE, TRUNCATE, and DROP?",
    keys: "sql duplicate having group by second highest dense_rank delete truncate drop union",
    a: `To find duplicate emails in SQL, we run SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1, using HAVING because WHERE cannot filter aggregate counts. To find the second highest order amount, we use SELECT MAX(amount) FROM orders WHERE amount < (SELECT MAX(amount) FROM orders) or DENSE_RANK(). For table cleanup, DELETE removes filtered rows with rollback support, TRUNCATE removes all rows rapidly and resets identity counters, and DROP deletes the entire table structure permanently.`,
    cross: "What challenges did you solve when running Selenium inside Docker on GitHub Actions?"
  },
  {
    cat: "DOCKER, CI/CD & GIT",
    q: "What real issues did you fix when running Selenium inside Docker on GitHub Actions?",
    keys: "docker selenium standalone-chrome shm-size root github actions maven cache always",
    a: `Tests passed locally on Windows but failed inside selenium/standalone-chrome due to non-root folder permissions and Docker's default 64MB /dev/shm shared memory limit causing Chrome crashes. We fixed this in GitHub Actions by passing container options: --user root --shm-size=2g, installing Maven in the container step, running Chrome with --headless=new and --window-size=1920,1080, caching ~/.m2/repository, and adding if: always() on the artifact upload step so reports upload even on failures.`,
    cross: "How did you configure Jenkins pipelines for parameterized regression builds?"
  },
  {
    cat: "DOCKER, CI/CD & GIT",
    q: "How do you resolve Git merge conflicts and use git stash, rebase, and cherry-pick?",
    keys: "git merge conflict pull fetch rebase stash cherry-pick branch workflow",
    a: `When two engineers modify the same Page Object or test runner, we run git pull, inspect the conflict markers together to retain both valid updates, remove the markers, run a quick smoke check, and commit cleanly. During daily work, we use git stash to temporarily shelve unfinished changes before switching branches, git rebase to replay feature commits cleanly onto main, and git cherry-pick to apply a single critical locator fix onto a release branch.`,
    cross: "How did you configure Appium for Android mobile automation in your framework?"
  },
  {
    cat: "MOBILE & APPIUM",
    q: "How did you configure Appium for Android testing and handle Hybrid WebView contexts?",
    keys: "appium android capabilities uiautomator2 emulator inspector webview native context scroll",
    a: `In MobileBase.java, we configured UiAutomator2Options with platformName='Android', deviceName for our Android Studio emulator, automationName='UiAutomator2', appPackage, and appActivity connecting to the Appium server. We inspected elements with Appium Inspector using accessibilityId and resource-id, used UiScrollable for vertical scrolling, and switched between NATIVE_APP and WEBVIEW contexts via driver.getContextHandles() when automating embedded web pages.`,
    cross: "Now let's move to a quick Java coding problem!"
  }
);
