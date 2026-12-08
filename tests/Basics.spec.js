import {test} from '@playwright/test' //Importing test runner

//old traditional way
test('To Launch The Browser Using Playwright',async({browser})=>{ //to create a test use the test folder 
   const context = await browser.newContext() //To create a context for launching the browser
   const page = await context.newPage() //To create a page in the browser 
   await page.goto("https://selenium.qabible.in/")
}) 

//New way to write a code 

test.only('Browser Launch using Latest Version',async({page})=>{
   await page.goto("https://selenium.qabible.in/")
})
