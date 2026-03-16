const {test, expect} =require('@playwright/test')

test('Home Page',async ({page})=>{ 
    /* async = JS is a asyncronised language. 
     It means it will not depends upon previous step. 
     So, when every step is depends upon previous step, 
     to make it happen we needs to handle 'promise'. 
     async keyword beore function written a promise and 
     await function keyword make the function wait for the promise. */

    await page.goto('https://demoblaze.com/index.html');

    const pageTitle = await page.title();
    const pageURL = await page.url();
    console.log("Page URL is: ", pageURL);
    console.log("Page title is: ", pageTitle);

    await expect(page).toHaveURL("https://demoblaze.com/index.html"); // validation 1
    await expect(page).toHaveTitle('STORE'); // validation 2

    await page.close();
} )
