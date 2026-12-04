import {test} from '@playwright/test'
import Login from '../POM/login.page.ts'
import data from "../TestData/Login Data.json"

test("Login Scenario Valid",async({page})=>{
    let LoginPage=new Login(page)
    for(let d of data.valid){
        await page.goto(d.url)
        await LoginPage.txtusername.fill(d.Username)
        await LoginPage.txtpassword.fill(d.Password)
        await LoginPage.btnlogin.click()
        
    }
})

test("Login Scenario Invalid",async({page})=>{
    let LoginPage=new Login(page)
    for(let d of data.invalid){
        await page.goto(d.url)
        await LoginPage.txtusername.fill(d.Username)
        await LoginPage.txtpassword.fill(d.Password)
        await LoginPage.btnlogin.click()
        
    }
})