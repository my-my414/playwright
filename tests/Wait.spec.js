//In Playwright by default wait is there , but the screen in not loaded with that time means we need to put a wait

import { test } from "@playwright/test";

test('Wait in playwright', async ({ page }) => {
    await page.goto("https://selenium.qabible.in/simple-form-demo.php");
    // Wait until the network becomes idle
    await page.waitForLoadState('networkidle');
    const textfield = page.locator('//input[@id="single-input-field"]');
    await textfield.fill("Akshaya");
});

