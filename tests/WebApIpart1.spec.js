const {test, expect, request} =require('@playwright/test');
const { before } = require('node:test');
const ApiUtils =require("./Utils/APIUtils");
const payloadsValue = {userEmail: "kkalpanasri98.k@gmail.com", userPassword: "Password@123"}
const orderPayload= {orders: [{country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3"}]}
let token;
let orderId;
test.beforeAll(async()=>{
//bypass the login 
const newcontext = await request.newContext();
const ApiUtils=new ApiUtils(newcontext,payloadsValue)
ApiUtils.createOrder(orderPayload);


//create the order using API

});
test('login' , async({page})=>{

await page.addInitScript((value)=>{
window.localStorage.setItem('token',value);
},token);

await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

//verified the Order in the order list

});

