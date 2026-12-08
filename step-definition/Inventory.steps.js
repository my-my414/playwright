import { Given, Then, When, setDefaultTimeout, Before, After, BeforeAll, AfterAll, BeforeStep, AfterStep, Status } from '@cucumber/cucumber'
import { chromium } from '@playwright/test'
import assert from 'assert'
import { TIMEOUT } from 'dns'

setDefaultTimeout(30000)
let browser, page, context

BeforeAll(async function() {
    browser = await chromium.launch({ headless: false, slowMo: 1000 })
})
AfterAll(async function() {
    if (browser) {
        await browser.close()
    }
})
Before(async function() {
    context = await browser.newContext()
    page = await context.newPage()
})

After(async function(scenario) {
    try {
        if(scenario.result.status===Status.FAILED&&page) {
            const screenshot = await page.screenshot()
            this.attach(screenshot, 'image/png')
        }
    }
    catch(err) {
        console.log(err.message)
    }
    finally {
        if (context) {
            await context.close()
        }
    }
})
BeforeStep(async function() {
    console.log("Step Starting")
})
AfterStep(async function() {
    console.log("Step Ending")
})
Given('User is on login page', async function() {
    await page.goto('https://www.saucedemo.com/', {
        waitUntil: 'load', //to wait until load
        timeout: 30000
    })
})
When('User logs in With {string} and {string} and clicks on login button', async function(Usernamevalue, Passwordvalue) {
    const username = page.locator('#user-name')
    const password = page.locator('#password')
    await username.fill(Usernamevalue)
    await password.fill(Passwordvalue)
    const loginbutton = page.locator('#login-button')
    await loginbutton.click()
})
Then('User should see {string}', async function(result) {
    if (result==='InventoryPage') {
        await page.waitForURL('**/inventory.html',
            {
                timeout:10000
            }
        )
    }
    else if (result==='errormessage') {
        const error = await page.locator('//h3[@data-test = "error"]').textContent()
        assert.ok(error.includes('Epic sadface'))
    }
})
Then('Inventory item count should be {string}',async function(count)
{
    if(count==='0')return
    const items=await page.locator('.inventory_item').count()
    assert.strictEqual(items,Number(count))
})

