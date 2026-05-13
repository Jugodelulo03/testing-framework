# Framework Layers

Repository link: PENDING_TO_ADD_GITHUB_LINK

## Objective

Build a clear, maintainable, and beginner-friendly API automation framework for the DummyJSON Posts API using TypeScript and Playwright Test.

## Selected API And Justification

The framework uses DummyJSON Posts API because it is public, simple to consume, and provides realistic GET, POST, and PUT operations that are ideal for API automation practice.

## Technology Stack

- TypeScript
- Playwright Test
- Playwright APIRequestContext
- DummyJSON

## Framework Layers Explanation

### Config Layer

The config layer centralizes environment values such as the base URL and endpoint paths. This keeps configuration out of the tests and prevents duplication.

### Client Layer

The client layer wraps the Playwright request object and exposes reusable GET, POST, and PUT methods. It helps keep low-level request logic out of the tests.

### Endpoint Layer

The endpoint layer groups business-oriented actions for the Posts resource, such as getting all posts, searching posts, creating a post, and updating a post.

### Test Data Layer

The test data layer stores reusable payloads for POST and PUT scenarios. This keeps data separated from test flow and makes tests easier to read and maintain.

### Assertions Layer

The assertions layer contains reusable validation helpers for post structures, list responses, created resources, and updated resources. This avoids repeating the same checks across multiple tests.

### Test Layer

The test layer contains the API test specifications grouped by HTTP method. Each spec file focuses on a single area of coverage and keeps tests independent.

### Documentation Layer

The documentation layer explains the project, architecture, AI usage, and relevant constraints such as DummyJSON response behavior.

## Why This Architecture Is Maintainable

- Each layer has a single responsibility.
- Tests stay readable because request logic, payloads, and assertions are extracted.
- Centralized configuration makes future environment changes easier.
- New endpoints and new test cases can be added with minimal duplication.

## Limitations Of DummyJSON

DummyJSON simulates POST and PUT behavior, but it does not guarantee that created or updated data will persist after the response. For that reason, tests validate the response contract only and do not depend on chained state.

## Conclusion

This layered design is appropriate for a homework or professional starter project because it is simple, scalable, and easy to understand while still following good automation practices.