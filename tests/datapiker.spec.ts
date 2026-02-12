import{test,expect, Locator} from "@playwright/test"
test("veryfy page data",async ({page})=>{
    //פקודה האומרת לטסט הספציפי הזה לרוץ פעמיים אם נכשל יש עוד אופציות 
    //test.describe.configure({ retries: 2 });
    await page.goto("https://testautomationpractice.blogspot.com/")
    /* await page.locator("#product_549").click()
    await page.locator("#travname").fill("Akash")
    await page.locator("#travlastname").fill("Ratore")

 */
await page.locator('//input[@name= "SelectedDate"]').click()
const montharry :string [] = await page.locator('//select[@class="ui-datepicker-month"]/option').allInnerTexts()
const month = await page.locator('//select[@class="ui-datepicker-month"]');
month.selectOption("May")
const yearselct = await page.locator('//select[@class="ui-datepicker-year"]')
yearselct.selectOption("2020")
await page.locator('body').click();
await page.locator("#start-date").fill("2025-12-05")

await page.screenshot({ path: 'screenshot.png' });


const year = "2024"
const monthppp = "February"
const deay = "7"

await page.locator('//input[@id ="datepicker"]').click()
while(true){
    const currentyear = await page.locator(".ui-datepicker-year").textContent()
    const currentmonth =await page.locator(".ui-datepicker-month").textContent()
    if(year === currentyear && monthppp === currentmonth){
        break;

    }
    await page.locator(".ui-icon.ui-icon-circle-triangle-w").click()
}
await page.locator(".ui-state-default").getByText(deay, {exact: true}).click()
await page.locator('body').click();

console.log(montharry)

await page.waitForTimeout(3000);

    

})
test("veryfy page titel",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    const tabel:Locator = page.locator("//table[@name='BookTable']")
    //console.log(await tabel.innerText())
    const rows = tabel.locator("tr")
    const allrows = await tabel.locator("tr").all()
    //console.log(await rows.count())
    const coloms = rows.locator("th")
    ///console.log(await coloms.count())
    const second = await rows.nth(2).locator("td").allInnerTexts()
    //console.log(second[3])
    for (const element of allrows.slice(1)) {
        const cols = await element.locator("td").allInnerTexts()
        const chec = cols[1]
        
        if(chec === "Mukesh"){
            const bookename = cols[0]
            const pris = cols[3]
            console.log(`is row of ${cols[1]} the pris is ${pris}`)

        }
        
    }



   
    
     await page.waitForTimeout(3000);
     
})