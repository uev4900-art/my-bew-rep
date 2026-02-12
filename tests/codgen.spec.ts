import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.dummyticket.com/dummy-ticket-for-visa-application/');
  await page.locator('#product_549').check();
  await page.getByRole('textbox', { name: 'First / Given name' }).click();
  await page.getByRole('textbox', { name: 'First / Given name' }).fill('etresgtrdg');
  await page.getByRole('textbox', { name: 'Last / Surname' }).click();
  await page.getByRole('textbox', { name: 'First / Given name' }).fill('etresgtrdgdfgd');
  await page.getByRole('textbox', { name: 'Last / Surname' }).click();
  await page.getByRole('textbox', { name: 'Last / Surname' }).fill('dfgdg');
  await page.getByRole('textbox', { name: 'Order Notes (optional)' }).click();
  await page.getByRole('textbox', { name: 'Order Notes (optional)' }).click();
  await page.getByRole('textbox', { name: 'Order Notes (optional)' }).fill('dgdgdgdg');
  await page.getByRole('textbox', { name: 'Date of birth' }).click();
  await page.getByRole('link', { name: '18' }).click();
  await page.getByRole('checkbox', { name: 'Add more passengers: (' }).check();
  await page.getByRole('textbox', { name: 'I\'m the only traveler' }).click();
  await page.getByRole('option', { name: 'add 2 more passengers (200%)' }).click();
  await page.getByRole('combobox').filter({ hasText: /^$/ }).fill('gdg');
  await page.locator('input[name="dob2"]').click();
  await page.getByRole('combobox').filter({ hasText: /^$/ }).fill('gdgd');
  await page.locator('#travname2').click();
  await page.locator('#travname2').fill('gdgd');
  await page.locator('#travlastname2').click();
  await page.locator('#travlastname2').fill('gdg');
  await page.locator('input[name="dob2"]').click();
  await page.getByRole('link', { name: '11', exact: true }).click();
});