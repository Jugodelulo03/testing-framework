# AI Usage

Repository link: PENDING_TO_ADD_GITHUB_LINK

## AI Tools Used

- GitHub Copilot
- GPT-5.4

## How AI Was Used

AI was used as support for proposing the initial project structure, generating a first version of the framework code, and drafting the project documentation.

## Main Prompt Used

The main prompt requested a minimal viable but professional API automation framework using TypeScript, Playwright Test, and DummyJSON Posts API, with layered architecture, 9 automated tests, and supporting documentation.

## Human Validation Performed

The student reviewed the generated structure, checked the test coverage, verified the separation of concerns, and validated the behavior by running the test suite.

## Decisions Made By The Student

- Use DummyJSON Posts API instead of JSONPlaceholder.
- Keep the framework focused on API testing only.
- Separate config, client, endpoint, test data, and assertions into distinct layers.
- Keep tests independent because POST and PUT are not truly persistent in DummyJSON.

## Adjustments And Review

The AI-generated output was reviewed and adjusted to ensure the framework remained simple, understandable, and aligned with the homework requirements. The final result was validated by the student before submission.

## Conclusion

AI was used as an accelerator for structure, initial code generation, and documentation, but the student reviewed, understood, and validated the final solution before considering it complete.