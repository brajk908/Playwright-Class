import { Locator, Page } from "@playwright/test"

class AddEmp{
    page:Page
    txtFname:Locator
    txtLname:Locator
    btnsave:Locator

    constructor(page:Page){
        this.page=page;
        this.txtFname=page.getByPlaceholder("First Name",{exact:true})
        this.txtLname=page.getByPlaceholder("Last Name",{exact:true})
        this.btnsave=page.locator('//button[@type="submit"]')
}
}
export default AddEmp