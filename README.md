# API Automation Homework

Repository link: https://github.com/Jugodelulo03/testing-framework.git

## Description

This project is a minimal viable but professional API automation testing framework built with TypeScript and Playwright Test. It focuses exclusively on API testing through Playwright's request and APIRequestContext capabilities, without any browser or UI coverage.

## Selected API And Justification

The selected API is DummyJSON Posts API with the base URL `https://dummyjson.com` and the main resource `/posts`.

Why DummyJSON:
- It is public and easy to consume for academic or homework purposes.
- It offers realistic REST endpoints for GET, POST, and PUT scenarios.
- It is well suited for validating request and response handling without requiring authentication.

## Technology Stack

- TypeScript
- Playwright Test
- Playwright APIRequestContext
- DummyJSON Posts API

## Project Structure

```text
api-automation-homework/
|-- docs/
|   |-- ai-usage.md
|   `-- framework-layers.md
|-- src/
|   |-- assertions/
|   |   `-- postsAssertions.ts
|   |-- clients/
|   |   `-- apiClient.ts
|   |-- config/
|   |   `-- environment.ts
|   |-- endpoints/
|   |   `-- postsEndpoint.ts
|   `-- test-data/
|       `-- postsData.ts
|-- tests/
|   |-- posts.get.spec.ts
|   |-- posts.post.spec.ts
|   `-- posts.put.spec.ts
|-- .gitignore
|-- package.json
|-- playwright.config.ts
|-- README.md
`-- tsconfig.json
```

## Preconditions

- Node.js 18 or newer
- npm available in the environment
- Internet access to reach `https://dummyjson.com`

## Installation

```bash
npm install
```

## How To Run The Tests

```bash
npm test
```

Optional script:

```bash
npm run test:headed
```

## How To View The Report

```bash
npm run test:report
```

## Implemented Tests

1. should get all posts
2. should get a post by id
3. should search posts by query
4. should create a post with valid data
5. should create a post with another user id
6. should create a post with special characters
7. should update post title and body
8. should update another post
9. should update post with long content

## DummyJSON Non-Persistence Note

DummyJSON simulates POST and PUT operations. The API returns a response as if the resource was created or updated, but it does not guarantee real persistence on the server. Because of that, this framework keeps each test independent and does not rely on data created in one test to be available in another test.