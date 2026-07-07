const {test , expect} = require('@playwright/test');
let orderId = "6a37bda7378febeacdc01668";
// test('Network responce' , async(page)=>{
// await page.route("https://rahulshettyacademy.com/AutomationPractice/", 
//      async route=>{
// let responce = await page.request.fetch(route.request());
// let body = json.stringnify();
// route.fulfill({
//     responce,
//     body,})
// });});

//request Responce
test('Network request' , async({page})=>{

await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.locator("#userEmail").fill("kkalpanasri98.k@gmail.com");
await page.locator("#userPassword").fill("Password@123");
await page.locator("#login").click();
await page.locator("[routerlink*='myorders']").click()
await page.locator("tbody .ng-star-inserted").filter({hasText:orderId});
//intercept the request


await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    route=>route.continue({url:"https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6a37bda7378febeacdc01665"}));
await page.locator("button:has-text('view')").click();
// await page.waitForURL("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*");
await page.pause;
console.log(await page.locator("p.blink_me").textContent());

});

test('block request',async({page})=>{
// await page.route("**/*.{png,jpg,jpeg}",
//     route=>route.abort());
// page.on('request',request=>console.log(request.url()));
// page.on('response',response=>console.log(response.url(),response.status()));
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.locator("#userEmail").fill("kkalpanasri98.k@gmail.com");
await page.locator("#userPassword").fill("Password@123");
await page.locator("#login").screenshot({path:'login.png'});
await page.locator("#login").click();                                                                                                 
await page.locator("[routerlink*='myorders']").click()
await page.screenshot({path:'screenshotproject.png'});   
await page.locator("tbody .ng-star-inserted").filter({hasText:orderId});
await page.locator("button:has-text('view')").click();
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.screenshot({path:'orderview.png',fullpage:true});   

});

//visual testing
test('Visual testing',async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("");
    expect(await page.screenshot()).toMatchSnapshot('login.png');

});