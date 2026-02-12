import{test,expect, Locator} from "@playwright/test"

/* test("test action", async ({page})=>{
    await page.goto("file:///C:/Users/YehudaVazana/Favorites/%D7%94%D7%A2%D7%9C%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%A0%D7%99%D7%9D%20%D7%95%D7%A7%D7%91%D7%A6%D7%99%D7%9D/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%20%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%94%20%D7%A7%D7%99%D7%A6%D7%95%D7%A8/webex/day/index.html")
    const fullname: Locator = await page.locator("#full-name")
    await expect(fullname).toBeVisible()
    await expect(fullname).toBeEnabled()
    //פקודה שמחזירה את הערך המקסימלי שהשדה יכול להכיל 
    let maxl = await fullname.getAttribute("maxlength")
    expect(maxl).toBe("15")
    console.log(maxl)
    await fullname.fill("yehuda eliya")
    let a = await  fullname.inputValue()
    expect(a).toBe("yehuda eliya")
    await page.waitForTimeout(6000)
}) */
// radio buttons
/* test("test radio action", async ({page})=>{
    await page.goto("file:///C:/Users/YehudaVazana/Favorites/%D7%94%D7%A2%D7%9C%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%A0%D7%99%D7%9D%20%D7%95%D7%A7%D7%91%D7%A6%D7%99%D7%9D/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%20%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%94%20%D7%A7%D7%99%D7%A6%D7%95%D7%A8/webex/day/index.html")
    const fullname: Locator = await page.locator("#full-name")
    //פקודה שמחזירה את הערך המקסימלי שהשדה יכול להכיל 
    let maxl = await fullname.getAttribute("maxlength")
    await fullname.fill("yehuda eliya")
    const malradiobuttn:Locator = await page.locator("#male")
    await expect(malradiobuttn).toBeEnabled()
    expect(await malradiobuttn.isChecked()).toBe(false)
    console.log(await malradiobuttn.isChecked())
    await malradiobuttn.check()
    console.log(await malradiobuttn.isChecked())
    await expect(malradiobuttn).toBeChecked()
    await page.waitForTimeout(6000)
})
 */
test("test radio action", async ({page})=>{
    await page.goto("file:///C:/Users/YehudaVazana/Favorites/%D7%94%D7%A2%D7%9C%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%A0%D7%99%D7%9D%20%D7%95%D7%A7%D7%91%D7%A6%D7%99%D7%9D/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%20%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%94%20%D7%A7%D7%99%D7%A6%D7%95%D7%A8/webex/day/index.html")
    const fullname: Locator = await page.locator("#full-name")
    //פקודה שמחזירה את הערך המקסימלי שהשדה יכול להכיל 
    let maxl = await fullname.getAttribute("maxlength")
    await fullname.fill("yehuda eliya")
    const prorperty:Locator = await page.getByLabel(" תכנות")
    await expect(prorperty).toBeEnabled()
    await prorperty.check()
    //const obys:string[] = [" תכנות"," ספורט"," מוזיקה"," טיולים"]
    const obys:Locator[] = await page.locator('//input[@class = "hobby-checkbox"]').all()
    //const chekbokss:Locator[] = obys.map(i =>page.getByLabel(i));
    for (const element of obys) {
        
       await element.check()
        
    }
    for (const element of obys.slice(-2)) {
        
        await element.uncheck()
        await expect(element).not.toBeChecked()
    }

    for (const element of obys) {
        if(await element.isChecked()){
            await element.uncheck()
            await expect(element).not.toBeChecked()
        }else{

            await element.check()
            await expect(element).toBeChecked()
        }
    }


    

    
    await page.waitForTimeout(6000)
    })
