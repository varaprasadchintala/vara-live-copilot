window.COPILOT_BANK = window.COPILOT_BANK || [];

window.COPILOT_BANK.push(
  {
    cat: "SELENIUM WEBDRIVER",
    q: "What is the difference between @FindBy, @FindBys, and @FindAll in PageFactory?",
    keys: "findby findbys findall pagefactory annotations locators and or",
    a: `In our Page Object classes like LoginPage.java, we choose among these three annotations based on locator stability. We use @FindBy when an element has a single unique attribute like our loginButton. We use @FindBys as a strict AND condition when every locator in the group must match, such as matching tagName='input' AND a specific data-qa attribute so it never picks a parent div. We use @FindAll as an OR fallback when an element's attribute changes across environments so Selenium matches whichever locator succeeds first.`,
    cross: "When does StaleElementReferenceException happen in PageFactory and how do you fix it?"
  },
  {
    cat: "SELENIUM WEBDRIVER",
    q: "What causes StaleElementReferenceException and how do you handle it?",
    keys: "staleelementreferenceexception stale element ajax refresh dom reload exception",
    a: `StaleElementReferenceException occurs when the DOM refreshes after an AJAX reload or page transition, causing Selenium's previously located WebElement reference to expire. In our framework, we handle this by avoiding storing WebElements in long-lived variables and instead re-locating the element freshly right before interacting with it. For dynamic search results or cart updates, we wrap the interaction inside an Explicit WebDriverWait or FluentWait configured to ignore StaleElementReferenceException.`,
    cross: "How do you handle ElementClickInterceptedException when an overlay or banner blocks a click?"
  },
  {
    cat: "SELENIUM WEBDRIVER",
    q: "How do you handle ElementClickInterceptedException and ElementNotInteractableException?",
    keys: "elementclickinterceptedexception elementnotinteractableexception overlay banner scroll javascriptexecutor",
    a: `ElementClickInterceptedException happens when a sticky header, loading spinner, or ad banner covers the target button, while ElementNotInteractableException happens when an element is hidden or disabled. First, we wait for any spinner overlay to disappear using ExpectedConditions.invisibilityOfElementLocated. Next, we scroll the element to the center of the viewport via JavascriptExecutor scrollIntoView({block: 'center'}) and wait for elementToBeClickable before clicking.`,
    cross: "Why do you avoid using JavascriptExecutor click() as your default click method?"
  },
  {
    cat: "SELENIUM WEBDRIVER",
    q: "Explain Implicit Wait, Explicit Wait, and Fluent Wait, and why mixing them is bad.",
    keys: "wait implicit explicit fluent webdriverwait synchronization mixing timeout eager",
    a: `Implicit Wait sets a global polling timeout for every findElement call across the WebDriver session, whereas Explicit Wait (WebDriverWait) pauses execution for a specific condition like elementToBeClickable on a single element. Fluent Wait extends Explicit Wait by letting us customize the polling interval and explicitly ignore exceptions like StaleElementReferenceException. We never mix Implicit and Explicit waits together because Implicit Wait runs underneath Explicit Wait's polling loop, causing unpredictable total wait delays.`,
    cross: "Why did you set PageLoadStrategy.EAGER in your BaseClass?"
  },
  {
    cat: "SELENIUM WEBDRIVER",
    q: "What is the difference between driver.get() vs driver.navigate().to(), and close() vs quit()?",
    keys: "driver get navigate back forward refresh close quit session memory leak",
    a: `Both driver.get() and navigate().to() open a URL, but driver.get() waits for the configured PageLoadStrategy without maintaining history, while navigate().to() preserves browser history so we can call back(), forward(), and refresh(). Similarly, driver.close() closes only the currently active tab leaving the WebDriver process alive, whereas driver.quit() closes all windows and terminates the session completely to prevent memory leaks.`,
    cross: "How do you switch between multiple browser windows or tabs?"
  },
  {
    cat: "SELENIUM WEBDRIVER",
    q: "How do you handle multiple windows, nested iframes, and JavaScript alerts in Selenium?",
    keys: "window handles tab iframe frame switchto alert accept dismiss defaultcontent parentframe",
    a: `For multiple browser tabs, we store the parent window ID using getWindowHandle(), loop through getWindowHandles(), switch to the child tab via driver.switchTo().window(handle), verify the content, close the child tab, and switch back to the parent. For nested iframes, we switch down to parent and child frames, then use parentFrame() to step up one level or defaultContent() to return to the main document. For alerts, we switch via driver.switchTo().alert() and call accept(), dismiss(), or sendKeys().`,
    cross: "How do you handle browser Basic Authentication popups in Selenium 4?"
  },
  {
    cat: "SELENIUM WEBDRIVER",
    q: "How do you automate Shadow DOM elements, SVG icons, and Basic Auth in Selenium 4?",
    keys: "shadow dom shadowroot svg local-name xpath css basic auth hasauthentication",
    a: `Standard XPath cannot pierce Shadow DOM boundaries, so in Selenium 4 we locate the shadow host element, call host.getShadowRoot(), and locate inner nodes using CSS selectors. For SVG icons, standard //svg XPaths fail because SVG uses the XML namespace, so we write XPaths using //*[local-name()='svg']. For browser Basic Auth dialogs, we cast the driver to HasAuthentication and register UsernameAndPassword credentials before navigating.`,
    cross: "How do you intercept network calls or emulate offline mode in Selenium 4?"
  },
  {
    cat: "SELENIUM WEBDRIVER",
    q: "How do you handle dynamic web tables and custom dropdowns without <select> tags?",
    keys: "web table pagination dynamic dropdown select unexpectedtagnameexception actions",
    a: `For standard HTML <select> dropdowns, we use Selenium's Select class with selectByVisibleText() or selectByValue(). When dealing with custom React or Bootstrap div dropdowns where the Select class throws UnexpectedTagNameException, we click the dropdown trigger container, wait for the option list visibility, and click the matching text using normalize-space() XPath. For paginated web tables, we loop through pages while the Next button is enabled and locate rows dynamically using //tr[td[text()='OrderID']].`,
    cross: "How do you handle file uploads and downloads in headless Chrome?"
  },
  {
    cat: "SELENIUM WEBDRIVER",
    q: "How do you handle file uploads and verify file downloads in headless CI containers?",
    keys: "file upload download sendkeys headless chrome prefs crdownload",
    a: `For file uploads, we never use Robot or AutoIT because they fail in headless Linux Docker containers—instead we pass the absolute file path directly to <input type='file'> via sendKeys(), unhiding it briefly via JavascriptExecutor if display is none. For downloads, we configure download.default_directory and prompt_for_download=false in ChromeOptions prefs and poll the download directory with FluentWait until the file appears without a .crdownload extension.`,
    cross: "Why do headless Chrome tests fail on desktop navbars even after calling window().maximize()?"
  }
);
