import {test} from '@playwright/test'

test('Frames in playwright',async({page})=>
{
    await page.goto("https://demoqa.com/frames")
    await page.waitForLoadState('networkidle');
    const frame1 = page.frameLocator('#frame1')
    console.log(await frame1.locator('#sampleHeading').textContent())
})