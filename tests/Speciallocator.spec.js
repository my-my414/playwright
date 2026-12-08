import {test} from '@playwright/test' //Importing test runner

test('Special Locators using getByRole',async({page})=>
{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")//navigating to the page
    const textfield = page.getByRole('textbox',{name:"Message"}) //for every text field role will be textbox
    await textfield.fill("Hello")
    const showmessagebutton = page.getByRole('button',{name:"Show Message"})
    await showmessagebutton.click()
})

test('special locator using getBytext',async({page})=>
{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")//navigating to the page
    const textfield = page.getByRole('textbox',{name:"Message"}) //for every text field role will be textbox using role
    await textfield.type("ak")
    const showmessgaebutton = page.getByText('Show Message')
    await showmessgaebutton.click()
})

test('special locator using getByLabel',async({page})=>
{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")//navigating to the page
    const textfield1 = page.getByLabel('Enter Message')
})

test('special locator using getByPlaceholder',async({page})=>
{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")//navigating to the page
    const textfield1 = page.getByPlaceholder('Message')
})

test('special locator using getbytestID',async({page})=>
{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")//navigating to the page
    // custom example
    //  <button data-testid = “login-button”>Login</button>
    const testidlocator = page.getByTestId('login-button')
})

test('special locator using getByAltText',async({page})=>
{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")//navigating to the page
    //custom example
    // <img src = "logo.png" alt="company logo">
    const altatttributevalue = page.getByAltText('company logo')
})

test('Special locator using getByTitle',async({page})=>
{
    //custom example
    //<button title =”close”>X</button>
    const titleattribute =  page.getByTitle('close')
})