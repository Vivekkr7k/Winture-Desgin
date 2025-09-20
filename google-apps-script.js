// Google Apps Script code to save form data to Google Sheets
// Replace 'YOUR_SPREADSHEET_ID' with your actual spreadsheet ID from the URL

function doPost(e) {
  try {
    // Get the active spreadsheet
    const sheet = SpreadsheetApp.openById('1646nhO7mVj64ksJoOPMJ6rUChAe48s2Viy_rwAn1S4U').getActiveSheet();
    
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Prepare the row data
    const rowData = [
      data.timestamp || new Date(),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.projectType || '',
      data.message || ''
    ];
    
    // Add the data to the sheet
    sheet.appendRow(rowData);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({success: true, message: 'Data saved successfully'}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({message: 'Contact form endpoint is working'}))
    .setMimeType(ContentService.MimeType.JSON);
}
