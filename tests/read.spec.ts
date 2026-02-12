import{test,expect, Locator} from "@playwright/test"
import { allure } from "allure-playwright";
import fs from 'fs';
const jsonPath = "C:\\Users\\YehudaVazana\\Favorites\\העלת אפיונים וקבצים\\לימודי אוטומציה קיצור\\outomtion\\datatest\\testjson.json"; 
const loginData: any = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
     
test("Play Wright Locator By Text",async ({page})=>{
     await allure.description("טסט זה בודק את תהליך הלוגין מקצה לקצה");
    await allure.owner("יהודה וזנה");
    await allure.severity("critical"); // הגדרת חשיבות הטסט
    await allure.link("https://jira.com/task/123", "קישור למשימה ב-Jira");
     await page.goto("https://testautomationpractice.blogspot.com/")
    const specificUser = loginData[0];
    await page.locator("#name").fill((specificUser.username))
    //await page.fill('#name', specificUser.username); // גישה לנתון ספציפי [cite: 86]
    await page.fill('#email', specificUser.password);
    

   
    
     await page.waitForTimeout(3000);
     
})