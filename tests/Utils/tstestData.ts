import {test} from '@playwright/test';
interface OrderTestData{
    userName:string;
    passWord:string;
    productName:string;
}

export const testData = test.extend<{ orderTestData: OrderTestData; }>({
    orderTestData :async ({}, use) => {
        await use({
       userName:"kkalpanasri98.k@gmail.com",
        passWord:"Password@123",
        productName:"adidas original"

        })
 

    }
})