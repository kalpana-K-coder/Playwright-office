import { expect, type Locator, type Page } from '@playwright/test';

export class ProdSearchandAdd{
page:Page;
cartButton:Locator;
checkoutButton:Locator;

constructor(page:Page){
    this.page=page;
    this.cartButton=page.locator("[routerlink*='cart']");
    this.checkoutButton=page.locator("text=Checkout");
}

async addProductToCart(productName:string){
   
    const products = this.page.locator(".card-body");
    await products.filter({has:this.page.locator("b", {hasText:productName})}).locator("text= Add To Cart").click();
}
async addCart(){
     await this.cartButton.click();
}
async checkOut(){
     await this.checkoutButton.click();
    
}
async selectCountry(){
    const country = this.page.locator("[placeholder*='Select Country']");
    await country.waitFor();
    await country.pressSequentially("ind");
    const dropdown = this.page.locator(".ta-results");
    await dropdown.waitFor();
      const optionsCount = await dropdown.locator("button").count();
      
        for(let i:number=0;i<optionsCount;i++){
        let text:string | null = await dropdown.locator("button").nth(i).textContent();
        if(text?.trim() === "India"){
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

}
    
}

