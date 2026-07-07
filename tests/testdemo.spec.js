const {test,expect} = require('@playwright/test');

test('Suggession',async({page})=>{

await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
await page.locator("#autocomplete").fill("ind");
const options = await page.locator(".ui-autocomplete");
await options.filter({hasText:"india"}).click();
});

test('checkbox',async({page})=>{

await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
await page.locator("#checkBoxOption1").click();
await expect(page.locator("#checkBoxOption1")).toBeChecked();
});

test('newTab',async({browser})=>{
const context = await browser.newContext();
const page = await context.newPage();

await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
const actionNewtab = await page.locator("#opentab");

const [newpage] = await Promise.all(
[
await actionNewtab.click(),
context.waitForEvent('page'),
])
});

test('iframe', async({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
const iframe =  page.frameLocator("#courses-iframe");
await iframe.locator("li a[href*='courses']:visible").click();
});
test.only('mousehover',async({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
await page.locator("#mousehover").hover;
const mouseaction = await page.locator(".mouse-hover-content");
await mouseaction.filter({hasText:'Reload'}).click();

})

