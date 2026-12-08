import {test} from "@playwright/test"

test('Dropdown in playwright',async({page})=>
{
    await page.goto("https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
    const dropdown1 = page.locator('#dropdowm-menu-1')
    await dropdown1.selectOption({index:2})
    await dropdown1.selectOption({value:'sql'})
    await dropdown1.selectOption({label:'C#'})
})

test('Dropdown in playwright 1',async({page})=>
{
    await page.goto("https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
    const dropdown2 = page.locator('#dropdowm-menu-2')
    await dropdown2.selectOption({index:2})
    await dropdown2.selectOption({value:'maven'})
    await dropdown2.selectOption({label:'JUnit'})
})

test('checkbox in playwright',async({page})=>
{
   await page.goto("https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
   const checkbox = page.locator('//input[@value="option-1"]')
   await checkbox.click()
   await checkbox.uncheck()
})

test('Radio button in playwright',async({page})=>
{
   await page.goto("https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
   const checboxval1 = page.locator('//input[@value="green"]')
   await checboxval1.click()
   const checboxval2 = page.locator('//input[@value="blue"]')
   await checboxval2.click()
})
