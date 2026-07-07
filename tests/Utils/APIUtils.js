module.export=class ApiUtils{

    constructor(newcontext,payloadsValue){
        this.newcontext=newcontext;
        this.payloadsValue=payloadsValue;
    }
    //Get Token
async getToken(){

const loginResponce = await this.newcontext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
        data:payloadsValue
    });
const responceJson = await loginResponce.json();
token = responceJson.token;
console.log(token);
return token;
}
//create order
async createOrder(){
    const orderresponce = await this.newcontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
{
data:orderPayload,
headers:{
    authorization : this.getToken(),
    'content-type' : 'application/json'
        }
});
const orderResponceJson = await orderresponce.json();
console.log(orderResponceJson);
orderId = orderResponceJson.orders;
console.log(orderId);
}
}