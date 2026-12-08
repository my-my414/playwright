import XLSX from 'xlsx' //importing xlsx class also created the variable as XLSX
export function getdata(row,column)//data reading from excel 
{
   const workbook = XLSX.readFile('testdata/testdata.xlsx') //excel file fetch and store
   const sheet = workbook.Sheets['loginpage']//to fetch the sheet .. inside [] is the sheet name 
   const celladdress = XLSX.utils.encode_cell({
    r:row-1, //to giving -1 means one excel row and column always starts from 0 
    c:column-1
   }) //excel data to excel convert
   const cell = sheet[celladdress] //encoding username password will store in cell variable
   return cell?cell.v:undefined //if the cell having value means return cell or else return undefined 
}