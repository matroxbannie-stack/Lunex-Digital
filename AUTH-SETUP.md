# 🔐 Authentication Setup Guide — Lunex Digital

This guide explains how to set up the new **user authentication** system:
Signup + email verification (OTP), Login, Forgot/Reset password (OTP), and **Login with Google**.

> ⚡ **Want to test immediately without any setup?** You can! See [Quick Test Mode](#-quick-test-mode-no-email-no-google) below — OTP codes will appear in your backend terminal.

---

## 📋 What was added

### New pages (with premium animations)
| Page | Route |
|------|-------|
| Sign up | `/signup` |
| Login | `/login` |
| Verify email (OTP) | `/verify-email` |
| Forgot password | `/forgot-password` |
| Reset password (OTP + new password) | `/reset-password` |
| User dashboard | `/profile` |

### New backend API (`/api/users`)
`register`, `verify-email`, `resend-otp`, `login`, `google`, `forgot-password`, `verify-reset-otp`, `reset-password`, `me`

### Auth flow
1. **Sign up** → account created (unverified) → 6-digit code emailed
2. **Verify email** → enter code → account activated & logged in
3. **Login** → email + password (or Google)
4. **Forgot password** → enter email → code emailed → enter code → set new password

---

## ⚙️ STEP 1 — Email Setup (Gmail App Password)

This lets the app send verification & reset codes by email.

### 1. Enable 2-Step Verification
- Go to https://myaccount.google.com/security
- Turn on **2-Step Verification** (required for app passwords)

### 2. Create an App Password
- Go to https://myaccount.google.com/apppasswords
- App name: type `Lunex Digital` → click **Create**
- Google shows a **16-character password** (like `abcd efgh ijkl mnop`)
- Copy it (remove spaces)

### 3. Add to `backend/.env`
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=youremail@gmail.com
SMTP_PASS=abcdefghijklmnop        # your 16-char app password (no spaces)
FROM_NAME=Lunex Digital
FROM_EMAIL=youremail@gmail.com
```

Restart the backend (`npm run dev`). Done! Emails will now be sent. ✅

> 💡 Tip: Check your spam folder for the first email. Mark it "Not spam".

---

## ⚙️ STEP 2 — Google Login Setup (Google Cloud Console)

This enables the **"Continue with Google"** button.

### 1. Create a Google Cloud project
- Go to https://console.cloud.google.com/
- Top bar → **Select a project** → **New Project** → name it `Lunex Digital` → **Create**

### 2. Configure the OAuth consent screen
- Left menu → **APIs & Services** → **OAuth consent screen**
- User Type: **External** → **Create**
- Fill: App name = `Lunex Digital`, your support email, developer email → **Save and Continue**
- Skip scopes → **Save and Continue**
- Add yourself under **Test users** (while in testing) → **Save**

### 3. Create the OAuth Client ID
- Left menu → **APIs & Services** → **Credentials**
- **+ Create Credentials** → **OAuth client ID**
- Application type: **Web application**
- Name: `Lunex Web`
- **Authorized JavaScript origins** → Add:
  ```
  http://localhost:5173
  ```
  (and later your live domain, e.g. `https://lunexdigital.com`)
- **Authorized redirect URIs** → Add:
  ```
  http://localhost:5173
  ```
- Click **Create**

### 4. Copy the Client ID
You'll get a **Client ID** like:
```
1234567890-abcdefg.apps.googleusercontent.com
```

### 5. Add it to BOTH `.env` files (same value)

**`frontend/.env`:**
```env
VITE_GOOGLE_CLIENT_ID=1234567890-abcdefg.apps.googleusercontent.com
```

**`backend/.env`:**
```env
GOOGLE_CLIENT_ID=1234567890-abcdefg.apps.googleusercontent.com
```

Restart **both** frontend and backend. The Google button will now work. ✅

> ⚠️ The Client ID **must be identical** in both files, or Google login will fail verification.

---

## 🧪 Quick Test Mode (No email, no Google)

You don't need email or Google set up to test the auth flow:

- **Leave `SMTP_USER`/`SMTP_PASS` empty** → When someone signs up or resets a password, the **6-digit OTP is printed in your backend terminal** instead of being emailed. Copy it from there and paste it on the verify page.
- **Leave `VITE_GOOGLE_CLIENT_ID` empty** → The Google button shows a small "setup needed" notice instead of erroring. Email/password signup still works fully.

Example terminal output when SMTP isn't configured:
```
📧 ───────── EMAIL (SMTP not configured) ─────────
To:      test@example.com
Subject: Verify your email · Lunex Digital
Set SMTP_USER & SMTP_PASS in .env to send real emails.
─────────────────────────────────────────────────
```
> The actual OTP is in the email HTML — for quick testing, configure Gmail (Step 1); it only takes 2 minutes.

---

## ✅ Testing checklist

1. Start backend: `cd backend && npm run dev`
2. Start frontend: `cd frontend && npm run dev`
3. Open http://localhost:5173/signup
4. Sign up → you should land on the **Verify Email** page
5. Enter the OTP (from your email, or backend terminal in test mode)
6. You're logged in and redirected to `/profile` 🎉
7. Try **Logout** → **Login** → **Forgot password** flow
8. (If configured) Try **Continue with Google**

---

## 🛟 Troubleshooting

| Problem | Fix |
|--------|-----|
| Email not arriving | Check spam; confirm App Password is correct & 2FA is on; port `587` |
| `Google authentication failed` | Client ID mismatch between frontend & backend `.env`; restart both |
| Google button doesn't show | `VITE_GOOGLE_CLIENT_ID` not set or still the placeholder; restart frontend |
| `Invalid or expired code` | OTP expires in 10 min — request a new one |
| Gmail blocks login | Use an **App Password**, not your normal Gmail password |

---

Everything else (running the project, MongoDB, admin panel) is in the main **README.md**.
