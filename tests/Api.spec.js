import {test} from '@playwright/test'

test('Get Request - To Fetch Data', async ({ request }) =>
{
    const response = await request.get('https://jsonplaceholder.typicode.com/users/1')
    expect(response.ok()).toBeTruthy()
    const result = await response.json()
    console.log(result)
})

test('Post request to create an user', async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/users', {
        data: {
            name: 'akshayt',
            email: 'akshaya@yopmail.com'
        }
    })
    expect(response.status()).toBe(201)
    const result = await response.json()
    console.log(result)
})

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

test('Put request to update the entire data of an user', async ({ request }) => {
    const response = await request.put('https://jsonplaceholder.typicode.com/users/1', {
        data:
        {
            name: 'akshaya',
            email: 'akshaya@yopmail.com'
        }
    })
    expect(response.status()).toBe(200)
    const result = await response.json()
    console.log(result)
})

test('delete request for delete data', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/users/1')
    expect(response.status()).toBe(200)
    const result = await response.json()
    console.log(result)
})
