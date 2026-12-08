import { Given, Then, When, setDefaultTimeout } from '@cucumber/cucumber'
import { chromium } from '@playwright/test'
import assert from 'assert'

setDefaultTimeout(30000)
let browser, page
Given('User is on login page', async function () //preconditions are in given 
{
    browser = await chromium.launch({ headless: false, slowMo: 1000 })
    page = await browser.newPage()
    await page.goto('https://www.saucedemo.com/')
})
When('User enters valid username and valid password', async function () {
    const username = page.locator('#user-name')
    const password = page.locator('#password')
    await username.fill("standard_user")//invalid usernamess
    await password.fill("secret_sauce")//invalid password
})
When('click on login button', async function () {
    const loginbutton = page.locator('#login-button')
    await loginbutton.click()
})
Then('user should be logged in',async function()
{
   assert(await page.url().includes('https://www.saucedemo.com/inventory.html'))
   await page.close()
})
