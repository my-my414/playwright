import {test,expect} from "@playwright/test" //importing test runner and expect

test('Static web page visual testing',async({page})=>
{
    await page.goto("https://www.saucedemo.com/")
    await page.waitForLoadState('networkidle') //for network should idle
    await expect(page).toHaveScreenshot('SourceDemo.png',
        {
           threshold:0.2//0.2 pixel ... first and second screenhot between these much difference means visual tesing will be passed or else it will be failed
        }
    )
})