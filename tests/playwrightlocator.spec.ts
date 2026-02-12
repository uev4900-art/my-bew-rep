import{test,expect,Locator} from "@playwright/test"

/* test("Play Wright Locator AltText",async ({page})=>{
    await page.goto("http://demo.nopcommerce.com/")

    // מראה לרוב לפי תמונה 
    const a:Locator =  page.getByAltText("nopCommerce demo store")
    await expect(a).toBeVisible()
      const b:Locator =  page.getByText("Welcome to our store",{exact : true})
    await expect(b).toBeVisible()
   
   

}) */
//------------------- מראה לפי טקסט ויזואלי getByText צריך לראות באיזה תגיות הוא יכול לקרוא ואיזה לא 
/* test("Play Wright Locator By Text",async ({page})=>{
    await page.goto("http://demo.nopcommerce.com/")

 
    const b:Locator =  page.getByText(/Welcome\s+to\s+our\s+store/i)
    await expect(b).toBeVisible()
   

}) */
// ---------------------------------------getByRoleמראה אלמנטים לפי התפקיד ולא רק לפי הערך 
/* test("Play Wright Locator By Text",async ({page})=>{
    await page.goto("http://demo.nopcommerce.com/")

    
    const b :Locator =  page.getByRole("link", {name:"Register", exact : true})
    await b.click()
    await expect (page.getByRole("heading",{name:"Register"})).toBeVisible()
    
   

}) 
 */
// ------------------------- page.getByLabel() נותן להשתמש בערך של שדות קלט טוב לטפסים וכאלה 
/* test("Play Wright Locator By Text",async ({page})=>{
    await page.goto("http://demo.nopcommerce.com/")

    
    const b :Locator =  page.getByRole("link", {name:"Register", exact : true})
    await b.click()
    await page.getByLabel("First name:").fill("yehuda")
    await page.getByLabel("Last name:").fill("vazana")
    await page.getByLabel("Email:").fill("uwewue.gmail.com")
    await page.getByLabel("Company name:").fill("malammm")
    
    await expect ( page.getByLabel("Company name:")).toBeVisible
    await page.waitForTimeout(5000);
    
    
   

})  */
//------------------------------------getByPlaceholder נועד רק למקרה שלא שמו לייבל או מזהים אחרים 
/* test("Play Wright Locator By Text",async ({page})=>{
    await page.goto("http://demo.nopcommerce.com/")

    
    const b :Locator =  page.getByRole("link", {name:"Register", exact : true})
    
    await 
    page.getByPlaceholder("Search store").fill("yehuda")
    await page.waitForTimeout(5000);

})  */
// -------------------------------------getByTitle תופב רק טייטל כדאי להשתש רק שאין טקסט 
 /*    test("Play Wright Locator By Text",async ({page})=>{
    await page.goto("https://www.youtube.com/")

    
    
    
    //await page.getByTitle("דף הבית של YouTube").click()
    await expect (page.getByTitle("דף הבית של YouTube")).toBeVisible

    await page.waitForTimeout(5000);

})  */
test("Play Wright Locator By Text",async ({page})=>{
    await page.goto("file:///C:/Users/YehudaVazana/Favorites/%D7%94%D7%A2%D7%9C%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%A0%D7%99%D7%9D%20%D7%95%D7%A7%D7%91%D7%A6%D7%99%D7%9D/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%20%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%94%20%D7%A7%D7%99%D7%A6%D7%95%D7%A8/webex/day/index.html")

    
    
    
    //await page.getByTitle("דף הבית של YouTube").click()
    await  page.getByPlaceholder("הכנס שם מלא...").fill("yehuda")
    await  page.getByTestId("emailll-btn").fill("fjerwifgwr.gmail.com")
   
    await  expect (page.getByTestId("submit-btn")).toBeEnabled()

    await page.waitForTimeout(5000);
    
})  

