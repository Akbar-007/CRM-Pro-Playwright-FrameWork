const { test, expect } = require('@playwright/test');
const DashboardPage = require('../Pages/Dashboard.js');

test('Verify Dashboard page', async ({ page }) => {

    const dashboard = new DashboardPage(page);

    await dashboard.accessWebPage()
    await dashboard.details("demo", "1234")

    await expect(dashboard.dashboardHeading).toBeVisible();
     await expect(dashboard.leadsCard).toBeVisible();
     await dashboard.search('sathya')

});