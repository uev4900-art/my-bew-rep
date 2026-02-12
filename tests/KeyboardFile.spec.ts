import{test,expect, Locator,Keyboard} from "@playwright/test"

test("test radio action", async ({page})=>{
    await page.goto("file:///C:/Users/YehudaVazana/Favorites/%D7%94%D7%A2%D7%9C%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%A0%D7%99%D7%9D%20%D7%95%D7%A7%D7%91%D7%A6%D7%99%D7%9D/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99%20%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%94%20%D7%A7%D7%99%D7%A6%D7%95%D7%A8/webex/day/index.html")
    const keyboard = page.keyboard;

    const b = await page.locator("#keyboard-input")
    const a = await page.locator("#mirror-text")
    await b.focus()
    await b.fill("fvfr vf dfer dfb dbed dfbd dfbdf dfbd dfb ")
    //await keyboard.down("Control")
    await keyboard.press("Control+A")
    //await keyboard.up("Control")
    await keyboard.down("Control")
    await keyboard.press("Control+C")
    //await keyboard.up("Control")
    await b.focus()
    await a.click()
    await page.waitForTimeout(2000)
    //await keyboard.down("Control")
    await keyboard.press("Control+V")
    //await keyboard.up("Control")
    await a.focus()
    await keyboard.type(" זה נכנס בטייפ  ")
    await keyboard.insertText("זה נכנס באינרטקסט ")
    //צריך לזכור שבהעלת קבצים הלוכסנים תריכים להיות הפוכים או כפולים כמו שעשיתה פה 
    await page.locator("#single-upload").setInputFiles("C:\\Users\\YehudaVazana\\Favorites\\העלת אפיונים וקבצים\\לימודי אוטומציה קיצור\\outomtion\\Day22-Lab.pdf")
    await page.locator("#multi-upload").setInputFiles([
        "C:\\Users\\YehudaVazana\\Favorites\\העלת אפיונים וקבצים\\לימודי אוטומציה קיצור\\outomtion\\Day22-Lab.pdf",
        "C:\\Users\\YehudaVazana\\Favorites\\העלת אפיונים וקבצים\\לימודי אוטומציה קיצור\\outomtion\\Day23-Dropdowns-Part1.pdf",
        "C:\\Users\\YehudaVazana\\Favorites\\העלת אפיונים וקבצים\\לימודי אוטומציה קיצור\\outomtion\\Day27-DatePickers-Labs.pdf"
    ]);

    const [downl]  = await Promise.all([
        page.waitForEvent("download"),
        page.locator("#download-btn").click()
    ])
    await downl.saveAs("C:\\Users\\YehudaVazana\\Favorites\\העלת אפיונים וקבצים\\לימודי אוטומציה קיצור\\outomtion\\mydownchek.pdf")


    
    await page.waitForTimeout(6000)
    })
