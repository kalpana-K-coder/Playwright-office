const exceljs = require('exceljs');
const { test, expect } = require('@playwright/test');

async function writeExcelfile(serachText,updatedName) {
    
    const workbook = new exceljs.Workbook();
    await workbook.xlsx.readFile('/home/kalpana/Downloads/download.xlsx');
    const worksheet = workbook.getWorksheet('Sheet1');
    let output = await readExcelFile(worksheet,serachText);
    worksheet.getCell(output.row,output.col+2).value = updatedName;
    await workbook.xlsx.writeFile('/home/kalpana/Downloads/download.xlsx');

}
async function readExcelFile(worksheet, serachText){
    let output ={
        row:-1,
        col:-1
    }
worksheet.eachRow((row, rownumber) => {
        row.eachCell((cell, colnumber) => {
            if(cell.value && cell.value.toString().trim() === serachText)            {
                output.row = rownumber;
                output.col = colnumber;
                console.log("row number is "+output.row);
                console.log("col number is "+output.col);

            }
           
        })
    });
   return output;

}


test('Excel file read and write',async({page})=>{

    let serachText = "Mango";
    let updatedName = 411;

    await page.goto('https://rahulshettyacademy.com/upload-download-test/');
    const downloadPromise=page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click();
    const download = await downloadPromise;
    // await download.saveAs('/home/kalpana/Downloads/download.xlsx');
    await writeExcelfile(serachText,updatedName);
    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles('/home/kalpana/Downloads/download.xlsx');
    await page.screenshot({path:'fileupdate.png',fullpage:true});
    const searchTextElement = await page.getByText(serachText);
    const desiredRow=await page.getByRole('row').filter({ has: searchTextElement });
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updatedName.toString());


})

