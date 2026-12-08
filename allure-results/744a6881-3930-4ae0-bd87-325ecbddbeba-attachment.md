# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Api.spec.js >> Put request to update the entire data of an user
- Location: tests\Api.spec.js:39:6

# Error details

```
Error: apiRequestContext.put: getaddrinfo ENOTFOUND jsonplaceholder.typicode.com
Call log:
  - → PUT https://jsonplaceholder.typicode.com/users/1
    - user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.8078.4 Safari/537.36
    - accept: */*
    - accept-encoding: gzip,deflate,br
    - content-type: application/json
    - content-length: 43

```

# Test source

```ts
  1  | import { test, expect, request } from '@playwright/test'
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
  13 | test('Post request to create an user', async ({ request }) => {
  14 |     const response = await request.post('https://jsonplaceholder.typicode.com/users', {
  15 |         data: {
  16 |             name: 'akshayt',
  17 |             email: 'akshaya@yopmail.com'
  18 |         }
  19 |     })
  20 |     expect(response.status()).toBe(201)
  21 |     const result = await response.json()//json used to convert api call to json
  22 |     console.log(result)
  23 | })
  24 | 
  25 | //PATCH REQUEST
  26 | test('Patch request to update particular data of a user', async ({ request }) => {
  27 |     const response = await request.patch('https://jsonplaceholder.typicode.com/users/1', {
  28 |         data:
  29 |         {
  30 |             email: 'ak@yopmail.com'
  31 |         }
  32 |     })
  33 |     expect(response.status()).toBe(200)
  34 |     const result = await response.json()
  35 |     console.log(result)
  36 | })
  37 | 
  38 | //PUT REQUEST
  39 | test.only('Put request to update the entire data of an user', async ({ request }) => {
> 40 |     const response = await request.put('https://jsonplaceholder.typicode.com/users/1', {
     |                                    ^ Error: apiRequestContext.put: getaddrinfo ENOTFOUND jsonplaceholder.typicode.com
  41 |         data:
  42 |         {
  43 |             name: 'akshaya',
  44 |             email: 'ak@yopmail.com'
  45 |         }
  46 |     })
  47 |     expect(response.status()).toBe(200)
  48 |     const result = await response.json()
  49 |     console.log(result)
  50 | })
  51 | 
  52 | 
  53 | 
  54 | 
```