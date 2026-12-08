import {test} from '@playwright/test'
import {getdata} from "../utils/ExcelRead.js"

test('Excel file value reader',async({page})=>
{
    await page.goto("https://www.saucedemo.com/")
    const usernamevalue = getdata(1,1)
    const passwordvalue = getdata(1,2)
    const username = page.locator('#user-name')
    const password = page.locator('#password')
    const loginbutton = page.locator('#login-button')
    const newpagelement = page.locator("//span[text()='Products']")
    await username.fill(usernamevalue)//valid username 
    await password.fill(passwordvalue)//valid password
    await loginbutton.click()
})
   