const {test,expect}=require('@playwright/test'); // expect provides built-in assertions (like toHaveTitle, toHaveURL).
test('verify launch browser and navigate to URL', async ({ page }) => { //The test receives a page fixture from Playwright — this is an isolated browser tab for the test.
    await page.goto("https://www.w3schools.com/"); //await ensures the next line runs only after navigation begins/finishes
    await page.waitForTimeout(5000);

    const title = await page.title();
    console.log("Page Title is: " + title);

   const URL= page.url();
   console.log("Current URL is: " + URL);
})