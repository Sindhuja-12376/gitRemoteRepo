import { test } from "@playwright/test";

test("We are to learn git actions2git add .", async ({ page }) => {

    await page.goto("http://leaftaps.com");

    await page.locator('//input[@id="username"]').fill("sindhu9999guna@gmail.com");

    await page.locator('//input[@id="password"]').fill("Thanks123$$$");

    await page.locator('//input[@class="decorativeSubmit"]').click();

    await page.locator('//a[contains(text(),"CRM")]').click();

});
