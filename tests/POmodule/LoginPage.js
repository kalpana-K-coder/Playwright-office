class AddToCart {

constructor(page){
this.page=page;
this.userName=page.locator("#userEmail");
this.passWord=page.locator("#userPassword");
this.loginButton=page.locator("#login");
}

async goTo(){
 await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
}

async loginToApp(userName,passWord){
    await this.userName.fill(userName);
    await this.passWord.fill(passWord);
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');
}


}
module.exports = {LoginPage};