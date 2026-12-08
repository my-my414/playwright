//End to End Testing 
//Do it add to cart and give the assertions 
import {test,expect} from '@playwright/test'
test('End to End Testing',async({page})=>
{
    await page.goto("https://www.saucedemo.com/") //Navigation 
    const usernamefield = page.locator('#user-name')
    await usernamefield.fill("standard_user")
    const passwordfield = page.locator('#password')
    await passwordfield.fill("secret_sauce")
    const loginbuttonclick = page.locator('#login-button')
    await loginbuttonclick.click()
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html') //Verifying
    const addtocart = page.locator('#add-to-cart-sauce-labs-bike-light')
    await addtocart.click()
    const addtocarticon = page.locator('.shopping_cart_link')
    await addtocarticon.click()
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html') //verifying
    const checkoutbutton = page.locator('#checkout')
    await checkoutbutton.click()
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')//verifying
    const firstnamefield = page.locator('#first-name')
    await firstnamefield.fill('Akshaya')
    const lastnamefield = page.locator('#last-name')
    await lastnamefield.fill('Harikumar')
    const postalcode = page.locator('#postal-code')
    await postalcode.fill('629161')
    const continuebutton = page.locator('#continue')
    await continuebutton.click()
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html')//verifying
    const finishbutton = page.locator('#finish')
    await finishbutton.click()
    await expect(page.getByText('Checkout: Complete!')).toBeVisible()//Text Visible
})

