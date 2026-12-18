// OPTIONAL: Google Sheets order backup. Deploy as Web app, execute as Me,
// access: Anyone. Copy the deployed URL into config.js -> appsScriptUrl.
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Orders") || ss.insertSheet("Orders");
    if (sheet.getLastRow() === 0) sheet.appendRow(["Received at","Customer","Phone","Area","Address","Items JSON","Subtotal","Delivery","Payment","Status","Notes"]);
    sheet.appendRow([new Date(), data.customer.name, data.customer.phone, data.customer.area,
      data.customer.address, JSON.stringify(data.items), data.subtotal, data.deliveryCharge,
      data.paymentMethod, data.status, data.customer.notes]);
    return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
  } catch(err) {
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)})).setMimeType(ContentService.MimeType.JSON);
  }
}