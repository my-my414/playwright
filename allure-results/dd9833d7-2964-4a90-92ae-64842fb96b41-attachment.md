# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Api.spec.js >> Post request to create an user
- Location: tests\Api.spec.js:13:6

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 200
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | //GET REQUEST
  4  | test('Get Request - To Fetch Data', async ({ request }) => //here request fixture should be use
  5  | {
  6  |     const response = await request.get('https://jsonplaceholder.typicode.com/users/1')//id 1 user only selected
  7  |     expect(response.ok()).toBeTruthy()
  8  |     const result = await response.json()//json used to convert api call to json
  9  |     console.log(result)
  10 | })
  11 | 
  12 | //POST REQUEST
  13 | test.only('Post request to create an user', async ({ request }) => {
  14 |     const response = await request.get('https://jsonplaceholder.typicode.com/users', {
  15 |         data: {
  16 |             name: "akshaya",
  17 |             email: "akshaya@yopmail.com"
  18 |         }
  19 |     })
> 20 |     expect(response.status()).toBe(201)
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  21 |     const result = await response.json()//json used to convert api call to json
  22 |     console.log(result)
  23 | })
  24 | 
  25 | 
```