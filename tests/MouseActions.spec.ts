
import{test,expect, Locator} from "@playwright/test"

test("test radio action", async ({page})=>{
    await page.goto("file:///C:/Users/YehudaVazana/Favorites/%D7%94%D7%A2%D7%9C%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%A0%D7%99%D7%9D%20%D7%95%D7%A7%D7%91%D7%A6%D7%99%D7%9D/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%20%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%94%20%D7%A7%D7%99%D7%A6%D7%95%D7%A8/webex/day/index.html")
    await page.waitForTimeout(4000)
    page.locator("#menu-hover").hover()
    await page.setViewportSize({ width: 1920, height: 1080 });
    const a = page.locator('//div[@class="dropdown-content"]');
    await expect (a).toBeVisible();
    await page.locator("#double-click-btn").dblclick()
    await page.locator("#right-click-btn").click({button: 'right'})
    /* const drug = await page.locator("#drag-source")
    const target = await page.locator("#drop-target")
    await drug.dragTo(target) */
   /*  const element = await page.locator("#drag-source")
    const box = await element.boundingBox();
    const element2 = await page.locator("#drop-target")
    const box2 = await element2.boundingBox();


await page.waitForTimeout(6000)
    if(box && box2){
        
        const centerX = box.x + box.width / 2;
        const centerY = box.y + box.height / 2;
        const centerX2 = box2.x + box2.width / 2;
        const centerY2 = box2.y + box2.height / 2;

        //await page.mouse.move(centerX, centerY)
        
        await page.mouse.move(centerX, centerY);
        
        await page.mouse.down();
        
        await page.mouse.move(centerX2, centerY2, { steps: 20 })
       
        await page.mouse.up()
        
    }
 */
    


   //await page.locator('#finish-btn').scrollIntoViewIfNeeded();
   await page.evaluate(() => {
 window.scrollTo(0, document.body.scrollHeight);
})
await page.evaluate(()=>{
    window.scrollTo(0,document.body.scrollHeight )
})
    
window.scrollTo(0,document.body.scrollHeight )
    
    await page.waitForTimeout(6000)
    })
