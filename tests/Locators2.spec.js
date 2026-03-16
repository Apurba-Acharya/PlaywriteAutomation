// const {test, expect} = require('playwright/test') Or, import {test,expect} from '@playwright/test'

import {test,expect} from '@playwright/test'

test('Locators', async ({page})=>{
    await page.goto("https://demoblaze.com/index.html");

    // Playwright supports: Property, CSS, XPath

    // await page.locator('id=login2').click(); // type 1 
    await page.click('id=login2'); // type 2(preferable): used unique property of an element
    
    // await page.locator('#loginusername', 'testQWER').fill(); // type 1
    await page.fill('#loginusername', 'testQWER'); // type 2(preferable): used unique CSS of an element

    // await page.type('#loginusername', 'testQWER'); // This is like fill();

    await page.fill("#loginpassword", 'test@123');

    await page.click("//button[normalize-space()='Log in']"); // used unique XPath of an element

    const logoutLink = await page.locator("//a[@id='logout2']");
    await expect (logoutLink).toBeVisible();

    await page.close;
})