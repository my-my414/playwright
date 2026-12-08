import {test} from '@playwright/test' //Importing Test Runner 

test('CSS General Locator in Playwright',async({page})=>
{
     await page.goto('https://selenium.qabible.in/simple-form-demo.php') //Input Form URL page 
     const inputfield = page.locator('#single-input-field')//using id locator - When target element having id attribute we can use 
     const showmessagebutton = page.locator('#button-one') //using id locator 
     const inputfieldnew = page.locator('.form-control') //using class locator
     const showmessagebuttonnew = page.locator('.btn btn-primary')//using class locator   
     const showmessagebuttonusingattribute = page.locator('button[id="button-one"]')//using attribute 
})

test('Actions in Playwright',async({page})=>
{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php') //Input Form URL page 
    const inputfield = page.locator('#single-input-field')//using id locator - When target element having id attribute we can use 
    //await inputfield.type("Hi,I am Akshaya")//using type
    //await inputfield.type("How are you?")//using type
    await inputfield.fill("Hi all This is Akshaya")
    await inputfield.fill('How Are You?')
    const showmessagebutton = page.locator('#button-one') //using id locator 
    await showmessagebutton.click()
})

test('Xpath in playwright',async({page})=>
{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php') //Input Form URL page 
    //Absolute xpath
    const showmsgbutton = page.locator('/html/body/section/div/div/div[2]/div[1]/div/div[2]/form/button')//using absolute xpath
    //Relative xpath - //tagname[@attribute="attribute value"]
    const showmsgbutton2 = page.locator('//button[@id="button-one"]')//using relative xpath 

    //Features of xpath
    // //1.Text - //tagname[text()=”text value”]
    const showmessagebutton3 = page.locator['//button[text()="Show Message"]']//locator using text
    //2.Starts with method 
    //tagname[starts-with(text()=”Starting of text”)]
    const showmsgbutton4 = page.locator['//button[starts-with(text(),"Show")]'] //using starts with 
    //Using And Operator //tagname[@attribute = “attribute value” and @attribute = “attribute value”]
    const showmsgbutton5 = page.locator ['//button[@id="button-one" and  @class="btn btn-primary" ]'] //using AND  

})

test.only('Assignment:Enter two values to get the total',async({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php') //Input Form URL page 
    const entervalueA = page.locator('//input[@id="value-a"]')
    await entervalueA.fill("5")
    const entervalueB = page.locator('//input[@id="value-b"]')
    await entervalueB.fill("7")
    const gettotalbutton = page.locator('//button[@id="button-two"]')
    await gettotalbutton.click()
})