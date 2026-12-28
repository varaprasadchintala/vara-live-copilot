window.COPILOT_BANK = window.COPILOT_BANK || [];

window.COPILOT_BANK.push(
  {
    cat: "API & RESTASSURED",
    q: "Why do you use RequestSpecification and Jackson ObjectMapper in RestAssured?",
    keys: "restassured requestspecification jackson objectmapper serialization deserialization pojo",
    a: `In our framework, we build a reusable RequestSpecification using RequestSpecBuilder to centralize base URI, ContentType.JSON, and Bearer authentication headers across all API tests. Instead of maintaining fragile hardcoded JSON strings, we use Jackson ObjectMapper with Java POJO classes to serialize Java objects into JSON request payloads and deserialize JSON responses back into POJOs for clean TestNG assertions.`,
    cross: "How do you validate dynamic JSON responses when you don't have a POJO?"
  },
  {
    cat: "API & RESTASSURED",
    q: "How do you chain APIs in RestAssured and parse dynamic fields with JsonPath?",
    keys: "api chaining jsonpath extract token orderid restassured post get delete",
    a: `For end-to-end API chaining, we first send a POST login or order creation request and extract the dynamic access token or orderId using response.jsonPath().getString("token"). We store that value inside our shared TestContext (via PicoContainer) and pass it into subsequent GET, PUT, or DELETE requests via header("Authorization", "Bearer " + token) or pathParam("id", orderId).`,
    cross: "How did you resolve JsonPathException: Lexing failed while reading '<'?"
  },
  {
    cat: "API & RESTASSURED",
    q: "How did you resolve JsonPathException: Lexing failed on line 1 while reading '<'?",
    keys: "jsonpathexception lexing failed html response content-type debugging restassured",
    a: `We encountered that exception when an endpoint returned an HTML error page starting with <html> instead of JSON, or when response.asString() was passed incorrectly. To fix it, we first verified the HTTP status code and Content-Type header, logged response.body().asString() for debugging, and ensured our request headers explicitly included Accept: application/json before parsing with JsonPath.`,
    cross: "Difference between queryParam, pathParam, and formParam in RestAssured?"
  },
  {
    cat: "API & RESTASSURED",
    q: "Difference between queryParam, pathParam, and formParam in RestAssured?",
    keys: "queryparam pathparam formparam restassured url parameters",
    a: `We use pathParam when identifying a specific resource embedded directly in the URL path, such as /api/meters/{meterId}. We use queryParam for filtering, sorting, or searching after the question mark, such as /api/products?search=top. Form parameters (formParam) are used when submitting URL-encoded key-value pairs in traditional HTML form POST requests.`,
    cross: "How do you validate JSON Schema and response time SLAs in RestAssured?"
  },
  {
    cat: "API & RESTASSURED",
    q: "How do you validate JSON Schema, response time SLAs, and SSL certificates in RestAssured?",
    keys: "json schema validator response time sla hamcrest ssl relaxedhttpsvalidation multipart",
    a: `We add RestAssured's json-schema-validator dependency, store expected schemas in src/test/resources/schemas/, and assert matchesJsonSchemaInClasspath("product-schema.json") inside .then() to catch missing keys or wrong field types. We also verify performance SLAs using .time(lessThan(2000L)) with Hamcrest matchers, use .relaxedHTTPSValidation() on QA servers with self-signed certificates, and use .multiPart() for file upload endpoints.`,
    cross: "What is the difference between PUT, PATCH, and POST HTTP methods?"
  },
  {
    cat: "API & RESTASSURED",
    q: "Difference between PUT, PATCH, and POST, and Authentication vs Authorization?",
    keys: "put patch post idempotent authentication authorization bearer oauth2 basic auth",
    a: `POST creates a new resource and is non-idempotent, whereas PUT replaces the entire existing resource payload and is idempotent; PATCH updates only specific partial fields without overwriting the full object. Similarly, Authentication verifies who the user is—returning 401 Unauthorized if credentials or JWT tokens fail—while Authorization verifies what permissions that authenticated user has, returning 403 Forbidden if access is denied.`,
    cross: "Explain common HTTP status codes (400, 401, 403, 404, 409, 500) in negative API testing."
  },
  {
    cat: "API & RESTASSURED",
    q: "Explain common HTTP status codes (400, 401, 403, 404, 409, 500) and how you test negative API scenarios.",
    keys: "status codes 200 201 400 401 403 404 409 500 negative api testing",
    a: `In our negative API suites, we verify 400 Bad Request when sending malformed JSON or missing mandatory fields, 401 Unauthorized when omitting or expiring the Bearer token, and 403 Forbidden when a standard user tries to access an admin endpoint. We also check 404 Not Found for non-existent IDs, 409 Conflict for duplicate resource creation, and verify the backend never leaks internal stack traces on 500 errors.`,
    cross: "How do you validate backend database persistence after an API POST call?"
  }
);
