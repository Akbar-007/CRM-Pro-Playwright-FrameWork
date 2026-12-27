const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../Pages/LoginPage');

test.describe('CRMPro Login Module', () => {
  test(
    'TC_LOGIN_001: Verify login page loads',
    { tag: ['@smoke', '@regression'] },
    async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();

      // Flexible regex until you confirm the exact browser tab <title>
      // (sheet lists 'CRM Pro'; logo displays 'CRMPro')
      await expect(page).toHaveTitle(/CRM\s*Pro/i);
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.signInButton).toBeVisible();
      await expect(loginPage.signInButton).toBeEnabled();
    }
  );
});