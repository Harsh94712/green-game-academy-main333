# 📧 Email Setup Guide

## 🚀 Quick Setup for Real Emails

### Step 1: Enable Email in Backend
Edit `backend/.env`:

```env
EMAIL_ENABLED=true
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=Greenverse <noreply@greenverse.com>
```

### Step 2: Gmail Setup (Recommended)

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password**:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
   - Use this password in `EMAIL_PASS`

### Step 3: Test Email

```bash
# Restart backend to load new config
npm start
```

1. Go to forgot password page
2. Enter your email
3. Check your inbox for reset email
4. Click the reset link in email

## 🔧 Alternative Email Providers

### SendGrid
```env
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_USER=apikey
EMAIL_PASS=your-sendgrid-api-key
```

### Outlook/Hotmail
```env
EMAIL_HOST=smtp-mail.outlook.com
EMAIL_PORT=587
EMAIL_USER=your-email@outlook.com
EMAIL_PASS=your-app-password
```

### Custom SMTP
```env
EMAIL_HOST=your-smtp-server.com
EMAIL_PORT=587
EMAIL_USER=your-username
EMAIL_PASS=your-password
```

## 🛠️ Troubleshooting

### "Authentication failed"
- Check email/password are correct
- Use app password, not regular password
- Enable "Less secure app access" if needed

### "Connection timeout"
- Check firewall settings
- Try different port (465 for SSL)
- Verify SMTP server address

### Still using console?
- Make sure `EMAIL_ENABLED=true` in backend/.env
- Restart the backend server
- Check backend console for email status

## ✅ Verification

When emails are working, you'll see:
- ✅ "Email service is ready" in backend console
- 📧 "Password reset email sent" when sending
- 📬 Actual email in your inbox

When disabled, you'll see:
- 📧 "Email disabled - Reset link:" in console
- Reset link shown in EmailSimulator component