# Genrep Calculator

A simple web calculator built with HTML, CSS, and JavaScript, with end-to-end tests using Playwright.

## Live Repository

https://github.com/ellenegeld-eficode/genrep-calculator

## Project Features

- Basic arithmetic operations: addition, subtraction, multiplication, and division
- Decimal number input
- Clear button to reset the display
- Error handling for invalid expressions
- Black and yellow visual theme
- End-to-end tests for core calculator flows

## Project Structure

- [calculator.html](calculator.html) : Main calculator UI and logic
- [tests/calculator.spec.js](tests/calculator.spec.js) : Playwright end-to-end tests
- [playwright.config.js](playwright.config.js) : Playwright test configuration
- [STYLING_INSTRUCTIONS.md](STYLING_INSTRUCTIONS.md) : Theme and styling guide
- [package.json](package.json) : Scripts and development dependencies

## Prerequisites

- Node.js 18+ recommended
- npm

## Local Setup

1. Open a terminal in the project folder.
2. Install dependencies:
   npm install
3. Install Playwright browsers:
   npx playwright install

## Run Tests

Run all end-to-end tests:

npm run test:e2e

Run tests with Playwright UI mode:

npm run test:e2e:ui

Run tests in headed browser mode:

npm run test:e2e:headed

## How the App Runs During Tests

Playwright starts a local static server automatically using the configuration in [playwright.config.js](playwright.config.js), then opens:

http://127.0.0.1:4173/calculator.html

## Styling and Theme

This project follows a black and yellow theme standard. See [STYLING_INSTRUCTIONS.md](STYLING_INSTRUCTIONS.md) for the complete design rules and CSS guidance.

## Notes

- Current evaluation uses JavaScript expression evaluation.
- If you extend this project, consider replacing expression evaluation with a safer parser.

## License

ISC
