import { Locator, Page } from "@playwright/test"

class Login{
    page:Page
    txtusername:Locator
    txtpassword:Locator
    btnlogin:Locator

    constructor(page:Page){
        this.page=page;
        this.txtusername=page.getByPlaceholder("Username",{exact:true})
        this.txtpassword=page.getByPlaceholder("Password",{exact:true})
        this.btnlogin=page.locator('//button[@type="submit"]')
}
async loginMethod(url:string,username:string,password:string){
    await this.page.goto(url)
    await this.txtusername.fill(username)
    await this.txtpassword.fill(password)
    await this.btnlogin.click()
}
}

export default Login