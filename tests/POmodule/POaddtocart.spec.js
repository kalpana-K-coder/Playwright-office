const {test,expect} = require('@playwright/test');
const{POmanager}=require('./POmanger');

test('Add to cart',async({page})=>{

    const poManager=new POmanager(page);
    const loginPage =await poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.loginToApp("kkalpanasri98.k@gmail.com","Password@123");

    const prodSearchAndAdd= await poManager.getProduct();
    await prodSearchAndAdd.addProductToCart("adidas original");
    await prodSearchAndAdd.addCart();
    await prodSearchAndAdd.checkOut();
    await prodSearchAndAdd.selectCountry();

    // await page.locator("a.ng-star-inserted").click();
    // await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    // // let orderId=await page.locator("label.ng-star-inserted").textContent();
    // let orderId="6a3e1b28378febeacdcf7b84";
    // console.log(orderId);
    // await page.locator("button[routerlink='/dashboard/myorders']").click();
    // await page.locator("tbody").waitFor();
    // const rows = page.locator("tbody tr");
    // for(let i=0;i<await rows.count();i++){
    //     let rowOrderId = await rows.nth(i).locator("th").textContent();
    //     if(orderId.includes(rowOrderId)){
    //         await rows.nth(i).locator("button").first().click();
    //         break;
    //     }
    // }
    // let orderIdDetails = await page.locator(".col-text").textContent();
    // expect(orderId.includes(orderIdDetails)).toBeTruthy();

});