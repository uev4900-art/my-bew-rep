import{test,expect, Locator, BrowserContext} from "@playwright/test"
test("veryfy page data",async ({page,context})=>{
    

    //הדרך חפתוח 2 דפים שלא קשורים אחד לשני כמו בדיקות ל2 יוזרים וכזה רק לזכור שצריך לשלוח בראוזר בכניסה לטסט ולא פאג 
   /* const contextA = await browser.newContext();
   const pageA = await contextA.newPage();
   const contextB = await browser.newContext();
   const pageB = await contextA.newPage();
   await pageA.goto("file:///C:/Users/YehudaVazana/Favorites/%D7%94%D7%A2%D7%9C%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%A0%D7%99%D7%9D%20%D7%95%D7%A7%D7%91%D7%A6%D7%99%D7%9D/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%20%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%94%20%D7%A7%D7%99%D7%A6%D7%95%D7%A8/webex/day/index.html#")
   await pageB.goto("file:///C:/Users/YehudaVazana/Favorites/%D7%94%D7%A2%D7%9C%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%A0%D7%99%D7%9D%20%D7%95%D7%A7%D7%91%D7%A6%D7%99%D7%9D/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%20%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%94%20%D7%A7%D7%99%D7%A6%D7%95%D7%A8/webex/day/index.html#")
   pageA.locator("#open-tab").click()
   pageB.locator("#open-popup").click() */

   await page.goto("file:///C:/Users/YehudaVazana/Favorites/%D7%94%D7%A2%D7%9C%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%A0%D7%99%D7%9D%20%D7%95%D7%A7%D7%91%D7%A6%D7%99%D7%9D/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%20%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%94%20%D7%A7%D7%99%D7%A6%D7%95%D7%A8/webex/day/index.html#")


 const [newPage] = await Promise.all([
 context.waitForEvent('page'),
 page.locator("#open-tab").click()

])
await newPage.goto("https://www.dummyticket.com/dummy-ticket-for-visa-application/")



const [popup1] = await Promise.all([
 page.waitForEvent('popup'),
 page.locator("#open-popup").click()

])
console.log(await popup1.locator("//button").innerText())
popup1.locator("//button").click()
newPage.close()



await page.waitForTimeout(3000);

    

})
