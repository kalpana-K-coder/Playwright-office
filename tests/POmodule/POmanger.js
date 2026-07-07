const { LoginPage } = require('./LoginPage');
const { ProdSearchandAdd } = require('./ProdSearchandAdd');
class POmanager{

    constructor(page){
      this.page=page;
      this.loginPage = new LoginPage(this.page);
      this.prodSearchAndAdd = new ProdSearchandAdd(this.page);

    }
async getLoginPage(){
    return this.loginPage;
}
async getProduct(){
    return this.prodSearchAndAdd
}

}
module.exports={POmanager};