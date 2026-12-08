import { test, expect, request } from '@playwright/test'

//GET REQUEST
test('Get Request - To Fetch Data', async ({ request }) => //here request fixture should be use
{
    const response = await request.get('https://jsonplaceholder.typicode.com/users/1')//id 1 user only selected
    expect(response.ok()).toBeTruthy()
    const result = await response.json()//json used to convert api call to json
    console.log(result)
})

//POST REQUEST
test('Post request to create an user', async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/users', {
        data: {
            name: 'akshayt',
            email: 'akshaya@yopmail.com'
        }
    })
    expect(response.status()).toBe(201)
    const result = await response.json()//json used to convert api call to json
    console.log(result)
})

//PATCH REQUEST
test('Patch request to update particular data of a user', async ({ request }) => {
    const response = await request.patch('https://jsonplaceholder.typicode.com/users/1', {
        data:
        {
            email: 'ak@yopmail.com'
        }
    })
    expect(response.status()).toBe(200)
    const result = await response.json()
    console.log(result)
})

//PUT REQUEST
test('Put request to update the entire data of an user', async ({ request }) => {
    const response = await request.put('https://jsonplaceholder.typicode.com/users/1', {
        data:
        {
            name: 'akshaya',
            email: 'ak@yopmail.com'
        }
    })
    expect(response.status()).toBe(200)
    const result = await response.json()
    console.log(result)
})

//DELETE REQUEST
test.only('delete request for delete data', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/users/1')
    expect(response.status()).toBe(200)
    const result = await response.json()
    console.log(result)
})



