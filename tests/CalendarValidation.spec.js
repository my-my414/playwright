import {test,expect} from '@playwright/test'

test('calendar Validation',async({page})=>
{
    await page.goto("https://selenium.qabible.in/date-picker.php")
    const calendarbox = page.locator('#single-input-field') //using id
    await calendarbox.click()
    const targetyear = 2001
    //tobevisible method will be check the calendar is appear or not 
    await expect(page.locator('.datepicker-dropdown')).toBeVisible()
    const firstyearclick = page.locator('.datepicker-switch:visible')
    await firstyearclick.click()
    await firstyearclick.click()
    let attempt = 10 //toclick to previous button
    while(attempt--)
    {
        const decadetext = await firstyearclick.innerText()
        const startyear = parseInt(decadetext.split('-')[0].trim())
        if(targetyear>=startyear&&targetyear<=startyear+9)
        {
            break
        }
        const previousbutton = page.locator('.prev:visible')
        await previousbutton.click()
    }
    await page.locator('.year:visible').filter({hasText:'2001'}).click()
    await page.locator('.month:visible').filter({hasText:'Apr'}).click()
    await page.locator('.day:visible').filter({hasText:'12'}).click()
    const showdate = page.locator('#button-one')
    await showdate.click()
    
})
