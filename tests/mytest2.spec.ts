import{test,expect} from "@playwright/test"
/* 
test("titel",()=>{

}) */


test("veryfy page titel",async ({page})=>{
    await page.goto("https://www.youtube.com/")
   
    let titele:string = await page.title()
    console.log("titel is "+ titele)
    await expect(page).toHaveURL("https://www.youtube.com/");

})