import{test,expect,Locator} from "@playwright/test"
test("Play Wright Locator By Text",async ({page})=>{
        await page.goto("file:///C:/Users/YehudaVazana/Favorites/%D7%94%D7%A2%D7%9C%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%A0%D7%99%D7%9D%20%D7%95%D7%A7%D7%91%D7%A6%D7%99%D7%9D/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%20%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%94%20%D7%A7%D7%99%D7%A6%D7%95%D7%A8/webex/day/index.html")

        await page.locator('input#user-name').fill("vazana")
        await page.locator('//input[@type="email"]').fill("rrrr.co.il")

        await page.waitForTimeout(5000);

})
/* test("Play Wright Locator xpth",async ({page})=>{
        await page.goto("https://demo.nopcommerce.com/")
        await page.locator('(//div[@aria-labelledby="menu-1"]/div)[position()=4]').click()

        
         */
        

        await page.waitForTimeout(6000);

})
