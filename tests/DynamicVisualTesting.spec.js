import {test,expect} from '@playwright/test'

test('Dynamic visual testing',async({page})=>
{
    await page.goto("https://selenium.qabible.in/index.php")
    await page.waitForLoadState('networkidle')
    await page.locator('.carousel').evaluate((element)=>
    {
        element.style.display='none' //banners and sliders will be hide
    })
    await expect(page).toHaveScreenshot('sourcedemo1.png',{

        threshold:0.2
    })
}
)


