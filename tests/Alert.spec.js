import {test,expect} from '@playwright/test' 
import { createSecureServer } from 'node:http2'

test('Simple alert in playwright',async({page})=>
{
    await page.goto("https://selenium.qabible.in/javascript-alert.php")
    page.on('dialog',async dialogbox =>{ //dialog for alert handling 
        expect(dialogbox.message()).toBe('I am a Javascript alert box!')
        await dialogbox.accept()
    const clickbutton = '.btn btn-success'
    await clickbutton.click()
    })
})
//dimiss alert
test('Dismiss alert in playwright',async({page})=>
{
    await page.goto("https://selenium.qabible.in/javascript-alert.php")
    page.on('dialog',async dimissbox=>
    {
        expect(dimissbox.message()).toBe('Press a button!')
        await dimissbox.dismiss()
        const clickbutton1 = '.btn btn-warning'
        await clickbutton1.click()
    }
    )
})
//prompt alert
test('Prompt alert in playwright', async({page}) =>
{
    await page.goto("https://selenium.qabible.in/javascript-alert.php")

    page.on('dialog', async promptbox =>
    {
        expect(promptbox.message()).toBe('Please enter your name')
        await promptbox.accept("Akshaya")
        const clickbutton = page.locator('.btn.btn-danger')
        await clickbutton.click()
    }) 
})
