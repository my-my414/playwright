import {test} from '@playwright/test'

test('Mouse Hover in playwright',async({page})=>{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    const otherstab = page.locator('#others')
    await otherstab.hover()
})

test('Right click event in playwright',async({page})=>
{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    const otherstab = page.locator('#others')
    await otherstab.click({button:'right'})
})

test('doubleclick',async({page})=>
{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    const otherstab = page.locator('#others')
    await otherstab.dblclick() //for double click 
})

test.only('drag and drop',async({page})=>
{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    const otherstab = page.locator('#others')
    await otherstab.click()
    const draglocator = page.locator('//span[text()="Draggable n°1"]')
    const droplocator = page.locator('#mydropzone')
    await draglocator.dragTo(droplocator)


})