import{test,expect, Locator} from "@playwright/test"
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