import { expect } from '@playwright/test' //importing expect 
export class LoginPage //creating a class ... export is used to share this class to the another file 
{
    constructor(page) {
        this.page = page //this keyword is used to refer the current class object
        this.username = page.locator('#user-name')
        this.password = page.locator('#password')
        this.loginbutton = page.locator('#login-button')
        this.newpagelement = page.locator("//span[text()='Products']")
    }
    async navigatetoapplication() {
        await this.page.goto("https://www.saucedemo.com/")
    }
    async validusernameandpassword(usernamevalue,passwordvalue) {
        await this.username.fill(usernamevalue)//valid username 
        await this.password.fill(passwordvalue)//valid password
        await this.loginbutton.click()
    }
    async invalidusernameandpassword(invalidusernamevalue,invalidpasswordvalue) {
        await this.username.fill(invalidusernamevalue)//invalid username
        await this.password.fill(invalidpasswordvalue)//invalid password
        await this.loginbutton.click()
    }
    async validusernameandinvalidpassword(usernamevalue,invalidpasswordvalue) {
        await this.username.fill(usernamevalue)//valid username
        await this.password.fill(invalidpasswordvalue)//invalid password
        await this.loginbutton.click()
    }
    async invalidusernameandvalidpassword(invalidusernamevalue,passwordvalue) {
        await this.username.fill(invalidusernamevalue)//Invalid username
        await this.password.fill(passwordvalue)//Valid password
        await this.loginbutton.click()
    }
    async assertionforvalidusernameandpassword() {
        await expect(this.newpagelement).toHaveText("Products")
    }
    async assertionforinvalidusernameorpassword() {
        await expect(this.page).toHaveURL("https://www.saucedemo.com/")
    }
}

