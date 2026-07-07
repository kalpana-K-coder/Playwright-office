import { expect, type Locator, type Page } from '@playwright/test';

export class LoginPage {
page:Page;
userName:Locator;
passWord:Locator;
loginButton:Locator

constructor(page:Page){
this.page=page;
this.userName=page.locator("#userEmail");
this.passWord=page.locator("#userPassword");
this.loginButton=page.locator("#login");
}

async goTo(){
 await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
}

async loginToApp(userName:string,passWord:string){
    await this.userName.fill(userName );
    await this.passWord.fill(passWord);
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');
}


}
