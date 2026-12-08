import {test} from "@playwright/test"

test('Dropdown in playwright',async({page})=>
{
    await page.goto("https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
    const dropdown1 = page.locator('#dropdowm-menu-1')
    //dropdown selction using index value
    await dropdown1.selectOption({index:2})
    //using value attribute attribute value
    await dropdown1.selectOption({value:'sql'})
    //using text
    await dropdown1.selectOption({label:'C#'})
})

test('Dropdown in playwright 1',async({page})=>
{
    await page.goto("https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
    const dropdown2 = page.locator('#dropdowm-menu-2')
    //using index value
    await dropdown2.selectOption({index:2})
    //using attribute value
    await dropdown2.selectOption({value:'maven'})
    //using text
    await dropdown2.selectOption({label:'JUnit'})
})

test('checkbox in playwright',async({page})=>
{
   await page.goto("https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
   const checkbox = page.locator('//input[@value="option-1"]')
   //await checkbox.check()
   await checkbox.click()
   await checkbox.uncheck()
})

test.only('Radio button in playwright',async({page})=>
{
   await page.goto("https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
   const checboxval1 = page.locator('//input[@value="green"]')
   await checboxval1.click()
   const checboxval2 = page.locator('//input[@value="blue"]')
   await checboxval2.click()
})

