import {test} from '@playwright/test'

test('Multiplewindowhandling',async({page,context})=>
{
    page.goto("https://demo.guru99.com/popup.php") //context multiple window fixture 
    const newWindow = context.waitForEvent('page')
    const clickbutton = page.locator('//a[text()="Click Here"]')
    await clickbutton.click()
    const popup = await newWindow
    await popup.waitForLoadState()//new window waiting
    const emailid = popup.locator('//input[@name="emailid"]')
    await emailid.fill("akshaya11akshu@gmail.com")
    const submitbutton = popup.locator('//input[@name="btnLogin"]')
    await submitbutton.click()
})