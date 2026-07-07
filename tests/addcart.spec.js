const {test,expect} = require('@playwright/test');

test('Add to cart',async({page})=>{

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("kkalpanasri98.k@gmail.com");
    await page.locator("#userPassword").fill("Password@123");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    const products = page.locator(".card-body");
    const productName = "adidas original";
    await products.filter({has:page.locator("b", {hasText:productName})}).locator("text= Add To Cart").click();
    await page.locator("[routerlink*='cart']").click();
    await expect(page.locator("h3:has-text('adidas original')")).toBeVisible();
    await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Select Country']").type("ind",{delay:100});
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
    for(let i=0;i<optionsCount;i++){
        let text = await dropdown.locator("button").nth(i).textContent();
        if(text.trim() === "India"){
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }
    await page.locator("a.ng-star-inserted").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    // let orderId=await page.locator("label.ng-star-inserted").textContent();
    let orderId="6a3e1b28378febeacdcf7b84";
    console.log(orderId);
    await page.locator("button[routerlink='/dashboard/myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    for(let i=0;i<await rows.count();i++){
        let rowOrderId = await rows.nth(i).locator("th").textContent();
        if(orderId.includes(rowOrderId)){
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    // let orderIdDetails = await page.locator(".col-text").textContent();
    // expect(orderId.includes(orderIdDetails)).toBeTruthy();

});