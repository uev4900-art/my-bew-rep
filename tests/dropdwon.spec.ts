import{test,expect, Locator} from "@playwright/test"
/* test("test dropdown", async ({page})=>{
    await page.goto("file:///C:/Users/YehudaVazana/Favorites/%D7%94%D7%A2%D7%9C%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%A0%D7%99%D7%9D%20%D7%95%D7%A7%D7%91%D7%A6%D7%99%D7%9D/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%20%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%94%20%D7%A7%D7%99%D7%A6%D7%95%D7%A8/webex/day/index.html")
    await page.setViewportSize({ width: 1920, height: 1080 });
    const arrycuntry:Locator =await page.locator("#country-select")
    await arrycuntry.selectOption("גרמניה")
    await expect(arrycuntry).toHaveValue("DE")
    await arrycuntry.selectOption({index:3})
    await expect(arrycuntry).toHaveValue("UK")
    await arrycuntry.selectOption({value:"FR"})
    await expect(arrycuntry).toHaveValue("FR")
    await arrycuntry.selectOption({label:"ארצות הברית"})
    await expect(arrycuntry).toHaveValue("US")
    const arrycunt:string[] =await (await page.locator("#country-select > option").allTextContents()).map(text=>text.trim())
    //בודק מה הכמות ערכים שיש לי בדרופדאון
    //await expect(arrycunt).toHaveCount(6)
    console.log(arrycunt)
    await expect(arrycunt).toContain("גרמניה")// בודק אם המערך מכיל טקסט מסוים 
    for (const element of arrycunt) {
        console.log(element)
    }
    await page.waitForTimeout(6000)

}) */
//בודק אם יש כפילויות בדרופדאון
/* test("test dropdown", async ({page})=>{
    await page.goto("file:///C:/Users/YehudaVazana/Favorites/%D7%94%D7%A2%D7%9C%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%A0%D7%99%D7%9D%20%D7%95%D7%A7%D7%91%D7%A6%D7%99%D7%9D/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%20%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%94%20%D7%A7%D7%99%D7%A6%D7%95%D7%A8/webex/day/index.html")
    await page.setViewportSize({ width: 1920, height: 1080 });
    const arrycuntry:Locator =await page.locator("#country-select")
    
    const arrycunt:string[] =await (await page.locator("#skills-select > option").allTextContents()).map(text=>text.trim())
    const arrycuntrymolty:Locator =await page.locator("#skills-select")
    //await arrycuntrymolty.selectOption(["TypeScript","C#"])
    //await arrycuntrymolty.selectOption([{index:3},{index:2}])
    const arrycuntrymoltyy = new Set(arrycunt)
    //await arrycuntrymolty.selectOption(["csharp","java"])
    console.log(arrycuntrymoltyy)
    expect(arrycunt.length).toBe(arrycuntrymoltyy.size)


    
    await page.waitForTimeout(6000)

}) */
// בודק אם הרשימה מפולטרת  חשוב לזכור שצריך לשים ... כי SORT משנה את המערך המקורי ולא יוצרת מערך חדש 
/* test("test dropdown", async ({page})=>{
    await page.goto("file:///C:/Users/YehudaVazana/Favorites/%D7%94%D7%A2%D7%9C%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%A0%D7%99%D7%9D%20%D7%95%D7%A7%D7%91%D7%A6%D7%99%D7%9D/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%20%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%94%20%D7%A7%D7%99%D7%A6%D7%95%D7%A8/webex/day/index.html")
    await page.setViewportSize({ width: 1920, height: 1080 });
    const originallist:Locator =await page.locator("#country-select")
    
    const arrycunt:string[] =await (await page.locator("#skills-select > option").allTextContents()).map(text=>text.trim())
    const arrycuntrymolty:Locator =await page.locator("#skills-select")
    const sortlist:string[]= [...arrycunt].sort()
    console.log(arrycunt)
    console.log(sortlist)
    await expect(arrycunt).toEqual(sortlist)
    


    
    await page.waitForTimeout(6000)

}) */
test("test dropdown", async ({page})=>{
    await page.goto("file:///C:/Users/YehudaVazana/Favorites/%D7%94%D7%A2%D7%9C%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%A0%D7%99%D7%9D%20%D7%95%D7%A7%D7%91%D7%A6%D7%99%D7%9D/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%20%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%94%20%D7%A7%D7%99%D7%A6%D7%95%D7%A8/webex/day/index.html")
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.locator('//input').fill("java")
    //console.log(await page.locator('//div[@id="results-list"]').innerText())
    //const b:Locator =   page.locator('//div[@class="result-item"]').nth(2)
    await page.waitForTimeout(2000)
    //await b.click()
    //console.log(await page.locator("//tbody/tr").nth(2).allInnerTexts())
    //const a:string[] = await page.locator('//div[@class="result-item"]').allInnerTexts()
     const a:Locator[] = await page.locator('//div[@class="result-item"]').all()
    console.log(a)
    await a[2].waitFor({ state: 'visible' });
    await a[2].click()
    
    
    console.log(await page.locator('#text-compare').innerText())
    console.log(await page.locator('#text-compare').textContent())
    
    
    await page.waitForTimeout(3000)

})