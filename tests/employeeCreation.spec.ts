import {test} from '@playwright/test'
import Login from '../POM/login.page.ts'
import AddEmp from '../POM/employeeDetails.page.ts'
import data from '../TestData/Login Data.json'
import data1 from '../TestData/Employee details.json'

test.only("Employee creation",async({page})=>{

    for(let testdata of data.valid){
        let LoginPage=new Login(page)
    await LoginPage.loginMethod(testdata.url,testdata.Username,testdata.Password)
    }
    await page.locator('//a[@href="/web/index.php/pim/viewPimModule"]').click()
    await page.locator('//button[@class="oxd-button oxd-button--medium oxd-button--secondary"]').click()

    let employee =new AddEmp (page)
    for(let d of data1.valid){
        await employee.txtFname.fill(d.Fname)
        await employee.txtLname.fill(d.Lname)
        await employee.btnsave.click()
        
    }



})