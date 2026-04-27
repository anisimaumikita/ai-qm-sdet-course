# Test Automation Framework

## Stack
- **Framework**: Playwright
- **Language**: TypeScript
- **Reporting**: HTML, JUnit XML
- **Browsers**: Chromium, Firefox, WebKit

## Project Structure

```
├── src/
│   ├── pages/
│   │   └── BasePage.ts              # Base Page Object Model
│   ├── components/
│   │   └── BaseComponent.ts         # Reusable UI Components
│   ├── fixtures/
│   │   └── fixtures.ts              # Playwright Test Fixtures
│   ├── tests/
│   │   ├── BaseTest.ts              # Base Test Class with Assertions
│   │   └── example.spec.ts          # Example Tests
│   └── utils/
│       ├── helpers.ts               # Utility Helper Functions
│       └── logger.ts                # Logging Utility
├── tests/
│   └── e2e/
│       └── example.spec.ts          # E2E Test Examples
├── playwright-reports/              # Test Reports (Generated)
├── playwright.config.ts             # Playwright Configuration
├── tsconfig.json                    # TypeScript Configuration
├── package.json                     # Dependencies & Scripts
└── README.md                        # This File
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

## Configuration

### Environment Variables
Create a `.env` file in the project root:

```env
BASE_URL=https://example.com
LOG_LEVEL=INFO
ADMIN_USER=admin@example.com
ADMIN_PASSWORD=AdminPassword123!
TEST_USER=user@example.com
TEST_PASSWORD=UserPassword123!
```

### Playwright Config
Edit `playwright.config.ts` to customize:
- Test directory
- Browser configuration
- Timeout settings
- Retry policy
- Reporter options

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Specific Test File
```bash
npx playwright test tests/e2e/example.spec.ts
```

### Run Tests in Specific Browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run Tests with UI Mode
```bash
npx playwright test --ui
```

### Debug Tests
```bash
npx playwright test --debug
```

### Watch Mode
```bash
npx playwright test --watch
```

## Test Reports

### View HTML Report
```bash
npx playwright show-report playwright-reports
```

### Generate JUnit Report
Reports are automatically generated in `junit-results.xml`

## Creating Tests

### Basic Test Structure
```typescript
import { test } from '../src/fixtures/fixtures';
import { BasePage } from '../src/pages/BasePage';

test.describe('Feature Name', () => {
  test('should perform action', async ({ page, testData }) => {
    const basePage = new BasePage(page);
    
    // Arrange
    await basePage.navigateTo(testData.baseUrl);
    
    // Act
    // Perform actions
    
    // Assert
    // Verify results
  });
});
```

### Creating Page Objects
```typescript
import { BasePage } from './BasePage';
import { Page } from '@playwright/test';

export class LoginPage extends BasePage {
  readonly usernameInput = '#username';
  readonly passwordInput = '#password';
  readonly loginButton = 'button[type="submit"]';

  constructor(page: Page) {
    super(page);
  }

  async login(username: string, password: string) {
    await this.fillText(this.usernameInput, username);
    await this.fillText(this.passwordInput, password);
    await this.click(this.loginButton);
  }
}
```

### Creating Components
```typescript
import { BaseComponent } from '../components/BaseComponent';
import { Page, Locator } from '@playwright/test';

export class Header extends BaseComponent {
  readonly logo = '.logo';
  readonly menu = '.menu';

  constructor(page: Page, rootLocator: Locator) {
    super(page, rootLocator);
  }

  async clickLogo() {
    await this.click(this.logo);
  }
}
```

## Helper Functions

### Logger
```typescript
import { Logger } from '../utils/logger';

Logger.info('Test info message', { data: 'value' });
Logger.debug('Debug information');
Logger.warn('Warning message');
Logger.error('Error occurred', error);
```

### Utility Helpers
```typescript
import { 
  generateRandomString, 
  generateRandomEmail, 
  delay, 
  retry 
} from '../utils/helpers';

// Generate random string
const randomId = generateRandomString(10);

// Generate random email
const email = generateRandomEmail();

// Delay execution
await delay(1000);

// Retry with exponential backoff
const result = await retry(
  () => someFunctionThatMightFail(),
  3, // max attempts
  1000 // initial delay
);
```

## Naming Conventions

### Classes (PascalCase)
```typescript
export class BasePage { }
export class LoginPage { }
export class HeaderComponent { }
```

### Methods (camelCase)
```typescript
async fillLoginForm() { }
async verifySuccessMessage() { }
async clickSubmitButton() { }
```

### Test Names (descriptive, present tense)
```typescript
test('should log in successfully with valid credentials');
test('should display error message with invalid email');
test('should navigate to dashboard after login');
```

## Best Practices

1. **Use Page Objects**: Encapsulate page selectors and interactions in page classes
2. **Separate Concerns**: Keep tests focused on single actions/verifications
3. **DRY Principle**: Reuse fixtures, page objects, and base classes
4. **Meaningful Assertions**: Use clear, descriptive assertion messages
5. **Logging**: Use Logger utility for debugging and test reports
6. **Test Data**: Use fixtures and environment variables for test data
7. **Error Handling**: Implement proper error handling and logging
8. **Screenshots**: Use automatic screenshots on failure (configured in playwright.config.ts)

## Troubleshooting

### Tests Fail Intermittently
- Increase timeout in selectors
- Use `waitForElement()` before interactions
- Check network requests and API responses

### Browsers Not Found
```bash
npx playwright install
```

### Port Already in Use
- Kill process on that port
- Change port in configuration

### Unable to Connect to URL
- Verify `BASE_URL` in environment variables
- Check network connectivity
- Ensure test server is running

## CI/CD Integration

### GitHub Actions Example
```yaml
name: E2E Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npx playwright install
      - run: npm test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-reports/
```

## Contributing

1. Create feature branch
2. Follow naming conventions
3. Write tests for new features
4. Update documentation
5. Ensure all tests pass before submitting PR

## Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Page Object Model](https://playwright.dev/docs/pom)
- [TypeScript Support](https://playwright.dev/docs/languages-typescript)

## License

MIT License - feel free to use for personal or commercial projects
npm test

# Run tests in headed mode (see browser)
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Run tests in UI mode (interactive)
npm run test:ui

# View test report
npm run test:report
```

## 📝 Creating Test Files

### Example Page Object (Create `src/pages/LoginPage.ts`):

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
  }

  async login(username: string, password: string) {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
    await this.waitForPageLoad();
  }
}
```

### Example Test File:

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import Logger from '@utils/logger';

test('User should be able to login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await loginPage.goto('https://example.com/login');
  await loginPage.login('testuser', 'password123');
  
  const url = await loginPage.getCurrentUrl();
  expect(url).toContain('dashboard');
  
  Logger.info('Login test passed');
});
```

## 🛠️ Available Utilities

### Logger
```typescript
import Logger from '@utils/logger';

Logger.debug('Debug message', { data: 'value' });
Logger.info('Info message');
Logger.warn('Warning message');
Logger.error('Error message', error);
Logger.testStart('Test Name');
Logger.testEnd('Test Name', true);
```

### Helpers
```typescript
import { 
  generateRandomString, 
  generateRandomEmail, 
  delay, 
  retry, 
  formatDate 
} from '@utils/helpers';

const email = generateRandomEmail();
await delay(1000);
const result = await retry(() => someFunctionCall(), 3, 1000);
```

## 🎯 Best Practices

1. **Use Page Objects**: Create separate page classes for each page/feature
2. **Extend BasePage/BaseComponent**: Inherit common functionality
3. **Use TypeScript Paths**: Leverage path aliases for cleaner imports
4. **Log Important Steps**: Use Logger for better test visibility
5. **Handle Waits**: Use `waitForElement` and `waitForPageLoad` appropriately
6. **Organize Tests**: Group related tests using `test.describe()`
7. **Use Fixtures**: Leverage Playwright's `test.beforeEach` and `test.afterEach`

## 📊 Configuration

### playwright.config.ts
Key configurations:
- **testDir**: Test files location
- **testMatch**: Pattern for test files
- **retries**: Number of retries on failure
- **use**: Common browser options (timeout, tracing, screenshots)
- **projects**: Browser configurations (Chromium, Firefox, WebKit)

### Environment Variables
Set in `.env` file:
```
BASE_URL=https://your-app.com
ENVIRONMENT=staging
HEADLESS=true
TIMEOUT=10000
LOG_LEVEL=info
```

## 📚 Supported Browsers

- ✅ Chromium
- ✅ Firefox
- ✅ WebKit (Safari)
- ✅ Mobile Chrome
- ✅ Mobile Safari

Uncomment browser configurations in `playwright.config.ts` to enable.

## 🔍 Debugging

### Debug Mode
```bash
npm run test:debug
```

### UI Mode (Visual Test Runner)
```bash
npm run test:ui
```

### Screenshots & Videos
- Screenshots saved on failure
- Videos saved on failure
- Enable/disable in `playwright.config.ts`

## 📋 TypeScript Support

- Full TypeScript support with strict mode enabled
- Path aliases configured for cleaner imports
- Type definitions included for Playwright

## 🤝 Contributing

1. Follow the existing code structure
2. Use TypeScript strict mode
3. Add tests for new features
4. Update documentation

## 📄 License

MIT

## 🆘 Troubleshooting

### Tests not found
- Ensure test files match pattern `**/*.spec.ts`
- Check `testDir` in `playwright.config.ts`

### Locators not finding elements
- Use `test:debug` mode to inspect selectors
- Try more specific selectors
- Add appropriate waits

### Path aliases not working
- Ensure TypeScript paths are configured in `tsconfig.json`
- Rebuild if using IDE
- Check import statements use `@` prefix

---

For more information, visit [Playwright Documentation](https://playwright.dev)
