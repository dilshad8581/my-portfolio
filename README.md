# Md Dilshad Portfolio Website

A modern, responsive portfolio website built with React and Tailwind CSS.

## Features

- Responsive design with smooth animations
- Interactive contact form with email functionality
- Skills showcase with progress indicators
- Project gallery with live demos
- Professional layout and typography

## Contact Form Setup

To make the contact form functional, you need to set up EmailJS:

### Step 1: Create EmailJS Account
1. Go to [EmailJS](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

### Step 2: Create Email Service
1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail recommended)
4. Follow the setup instructions to connect your email
5. Note down your **Service ID**

### Step 3: Create Email Template
1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Use this template structure:

```
Subject: New Contact Form Message: {{subject}}

From: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

---
This message was sent from your portfolio website contact form.
```

4. Save the template and note down your **Template ID**

### Step 4: Get Public Key
1. Go to "Account" in your EmailJS dashboard
2. Find your **Public Key** in the API Keys section

### Step 5: Update the Code
In `src/components/Contact.jsx`, replace these placeholders with your actual values:

```javascript
const serviceId = 'your_service_id_here';
const templateId = 'your_template_id_here'; 
const publicKey = 'your_public_key_here';
```

### Step 6: Test the Contact Form
1. Fill out the contact form on your website
2. Check your email inbox for the message
3. Verify that all form data is being sent correctly

## Alternative: Direct Email Links
If you prefer not to set up EmailJS, the contact information already includes direct email links that will open the user's default email client.

## Development

```bash
npm install
npm run dev
```

## Deployment

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment to any static hosting service.