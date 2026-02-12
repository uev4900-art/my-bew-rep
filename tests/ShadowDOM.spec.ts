import{test,expect, Locator} from "@playwright/test"
test("handel dialog",async ({page})=>{
await page.goto("file:///C:/Users/YehudaVazana/Favorites/%D7%94%D7%A2%D7%9C%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%A0%D7%99%D7%9D%20%D7%95%D7%A7%D7%91%D7%A6%D7%99%D7%9D/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%20%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%94%20%D7%A7%D7%99%D7%A6%D7%95%D7%A8/webex/day/index.html#")
 console.log(await page.locator("#shadow-text").innerText())
 //console.log(await page.locator('//p[@id="shadow-text"]').innerText())
 //onst cockia= await page.context().cookies()
 console.log(await page.context().cookies())


 await page.context().addCookies([
    {
    name: "yeh",
    value: "12345",
    domain: 'example.com',
    path: '/',

 }
]);
console.log(await page.context().cookies())
await page.context().clearCookies()
console.log(await page.context().cookies())
await page.waitForTimeout(3000);
await page.locator('button:has-text("עוגייה ")').click()
await page.waitForTimeout(3000);
console.log(await page.context().cookies())







await page.waitForTimeout(3000);

    

})
