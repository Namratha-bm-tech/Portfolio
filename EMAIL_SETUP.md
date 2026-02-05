# Email Setup Instructions

## Option 1: EmailJS (Recommended - Sends directly to Gmail)

To make the contact form send emails directly to your Gmail inbox:

1. **Sign up at EmailJS**: Go to https://www.emailjs.com/ and create a free account

2. **Add Email Service**:
   - Go to "Email Services" → "Add New Service"
   - Choose "Gmail"
   - Connect your Gmail account (namrathareddy353@gmail.com)
   - Copy your **Service ID**

3. **Create Email Template**:
   - Go to "Email Templates" → "Create New Template"
   - Use this template:
     ```
     From: {{from_name}} <{{from_email}}>
     To: namrathareddy353@gmail.com
     Subject: Portfolio Contact: {{subject}}
     
     Name: {{from_name}}
     Email: {{from_email}}
     
     Message:
     {{message}}
     ```
   - Copy your **Template ID**

4. **Get Public Key**:
   - Go to "Account" → "General"
   - Copy your **Public Key**

5. **Update script.js**:
   - Open `script.js`
   - Find these lines and replace:
     ```javascript
     const serviceID = 'YOUR_SERVICE_ID';      // Replace with your Service ID
     const templateID = 'YOUR_TEMPLATE_ID';    // Replace with your Template ID
     const publicKey = 'YOUR_PUBLIC_KEY';      // Replace with your Public Key
     ```
   - Also update the EmailJS init line:
     ```javascript
     emailjs.init("YOUR_PUBLIC_KEY");  // Replace with your Public Key
     ```

6. **Test**: Fill out the contact form and submit. You should receive emails directly in your Gmail inbox!

---

## Option 2: Formspree (Alternative)

1. Go to https://formspree.io/
2. Sign up and create a new form
3. Set recipient email to: namrathareddy353@gmail.com
4. Copy your Form ID
5. Update `index.html` line 300:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
   Replace `YOUR_FORM_ID` with your actual Form ID

---

## Current Setup (Mailto Fallback)

Right now, the form uses a mailto link which opens your default email client. This works immediately but requires the visitor to have an email client configured.

To make emails appear directly in your Gmail inbox without any setup, use Option 1 (EmailJS) above.
