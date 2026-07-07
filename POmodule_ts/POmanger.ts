
import {LoginPage} from './LoginPage';
import{ProdSearchandAdd} from './ProdSearchandAdd'
import { expect, type Locator, type Page } from '@playwright/test';


export class POmanager{
    page:Page;
    loginPage :LoginPage;
    prodSearchAndAdd :ProdSearchandAdd;


    constructor(page:Page){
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
