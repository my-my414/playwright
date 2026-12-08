import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage' //importing class name 
import data from '../utils/LoginCredential.json' with {type:'json'} //importing json file 

test("Check login using valid username and valid password", async ({ page }) => {
    //await page.goto("https://www.saucedemo.com/")
    //const username = page.locator('#user-name')
    //const password = page.locator('#password')
    //const loginbutton = page.locator('#login-button')
    //const newpagelement = page.locator("//span[text()='Products']")
    //await username.fill("standard_user")//valid username 
    //await password.fill("secret_sauce")//valid password
    //await loginbutton.click()
    //await expect(newpagelement).toHaveText("Products")
    const usernamevalue = data.validusername
    const passwordvalue = data.validpassword
    const login = new LoginPage(page)
    {
        await login.navigatetoapplication()
        await login.validusernameandpassword(usernamevalue,passwordvalue)
        await login.assertionforvalidusernameandpassword()
    }
})

test("Check login using invalid username and invalid password", async ({ page }) => {
    //page.goto("https://www.saucedemo.com/")
    //const username = page.locator('#user-name')
    //const password = page.locator('#password')
    //const loginbutton = page.locator('#login-button')
    //await username.fill("standard_")//invalid username
    //await password.fill("secret_")//invalid password
    //await loginbutton.click()
    //await expect(page).toHaveURL("https://www.saucedemo.com/")
    const invalidusernamevalue = data.invalidusername
    const invalidpasswordvalue = data.invalidpassword
    const invalidlogin = new LoginPage(page)
    {
        await invalidlogin.navigatetoapplication()
        await invalidlogin.invalidusernameandpassword(invalidusernamevalue,invalidpasswordvalue)
        await invalidlogin.assertionforinvalidusernameorpassword()
    }
})

test("Check Login using valid username and invalid passord", async ({ page }) => {
    //page.goto("https://www.saucedemo.com/")
    //const username = page.locator('#user-name')
    //const password = page.locator('#password')
    //const loginbutton = page.locator('#login-button')
    //await username.fill("standard_user")//valid username
    //await password.fill("secret_sauc")//invalid password
    //await loginbutton.click()
    //await expect(page).toHaveURL("https://www.saucedemo.com/")
    const usernamevalue = data.validusername
    const invalidpasswordvalue = data.invalidpassword
    const validusernameandinvalidpassword = new LoginPage(page)
    {
        await validusernameandinvalidpassword.navigatetoapplication()
        await validusernameandinvalidpassword.validusernameandinvalidpassword(usernamevalue,invalidpasswordvalue)
        await validusernameandinvalidpassword.assertionforinvalidusernameorpassword()
    }
})

test("Check login using Invalid username and valid passord", async ({ page }) => {
    //page.goto("https://www.saucedemo.com/")
    //const username = page.locator('#user-name')
    //const password = page.locator('#password')
    //const loginbutton = page.locator('#login-button')
    //await username.fill("standard_use")//Invalid username
    //await password.fill("secret_sauce")//Valid password
    //await loginbutton.click()
    //await expect(page).toHaveURL("https://www.saucedemo.com/")
    const invalidusernamevalue = data.invalidusername
    const passwordvalue = data.validpassword
    const invalidusernameandvalidpassword = new LoginPage(page)
    {
        await invalidusernameandvalidpassword.navigatetoapplication()
        await invalidusernameandvalidpassword.invalidusernameandvalidpassword(invalidusernamevalue,passwordvalue)
        await invalidusernameandvalidpassword.assertionforinvalidusernameorpassword()
    }
})