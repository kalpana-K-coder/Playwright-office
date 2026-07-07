const {test , expect , request} =require('@playwright/test');

let token;
//login
test.beforeAll(async()=>{
const newContext= await request.newContext();
const loginResponce = await newContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    { 
        data:{userEmail: "kkalpanasri98.k@gmail.com", userPassword: "Password@123" }
    }
)                                                                                                                                                                                  
const responceJson = await loginResponce.json();
token = responceJson.token;
console.log(token);
console.log(responceJson)

});

//order creation





test('verified the order',async({page})=>{

await page.addInitScript((value)=>{
    window.localStorage.setItem('token',value);
},token);
await page.goto("https://rahulshettyacademy.com/client/#/auth/login")

await page.pause();
});