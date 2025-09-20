# Google Sheets Integration Setup

## Step 1: Set up Google Apps Script

1. Go to [Google Apps Script](https://script.google.com/)
2. Click "New Project"
3. Replace the default code with the content from `google-apps-script.js`
4. Save the project (Ctrl+S) and give it a name like "Contact Form Handler"

## Step 2: Deploy as Web App

1. In the Apps Script editor, click "Deploy" > "New deployment"
2. Click the gear icon next to "Type" and select "Web app"
3. Set the following:
   - Description: "Contact Form Handler"
   - Execute as: "Me"
   - Who has access: "Anyone"
4. Click "Deploy"
5. Copy the Web App URL (it will look like: `https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec`)

## Step 3: Update the Contact Component

1. Open `src/components/Contact.tsx`
2. Find line 29: `const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';`
3. Replace `YOUR_SCRIPT_ID` with the actual script ID from your Web App URL

## Step 4: Set up Google Sheet Headers

In your Google Sheet, add these headers in the first row:
- A1: Timestamp
- B1: Name
- C1: Email
- D1: Phone
- E1: Project Type
- F1: Message

## Step 5: Test the Integration

1. Start your React app
2. Fill out the contact form
3. Submit the form
4. Check your Google Sheet to see if the data appears

## Troubleshooting

- Make sure the Google Apps Script has permission to access your Google Sheet
- Check the browser console for any error messages
- Verify the Web App URL is correct in the Contact component
