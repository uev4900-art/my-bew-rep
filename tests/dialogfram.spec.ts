import{test,expect, Locator} from "@playwright/test"
test("handel dialog",async ({page})=>{
    await page.goto("file:///C:/Users/YehudaVazana/Favorites/%D7%94%D7%A2%D7%9C%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%A0%D7%99%D7%9D%20%D7%95%D7%A7%D7%91%D7%A6%D7%99%D7%9D/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%20%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%94%20%D7%A7%D7%99%D7%A6%D7%95%D7%A8/webex/day/index.html#")
 /*  page.once('dialog', async(dialog) =>{
    console.log('masage', dialog.message())
    dialog.accept()
  })
  await page.locator('//button[@class="btn-alert"]').click()


  page.once('dialog', async (dialog) => {
        console.log(dialog.message()); 
        await dialog.dismiss();
  })
  await page.waitForTimeout(3000);
  await page.locator('//button[@class="btn-confirm"]').click()

  page.once('dialog', async (dialog) => {
        console.log(dialog.message()); 
        await dialog.accept('My input text bla bla bla bla  bla ');
  })
  await page.waitForTimeout(3000);
  await page.locator('//button[@class="btn-prompt"]').click()
  

 */

console.log(await page.frames().length)
const a = await page.frameLocator("#frame1")

a.locator("#btn1").click()
console.log(await a.locator("#btn1").textContent())
const b = await page.frameLocator('#frame2').frameLocator("#child-frame")
console.log(await b.locator('//body[@style="background:#e8f5e9;"]').textContent())

await page.waitForTimeout(3000);

    

})
