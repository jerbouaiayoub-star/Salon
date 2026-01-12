# 📧 Email Reminder Setup Guide

Your app now has a **Send Reminder** button on each booking. To make it work, you need to set up email sending (it's **free and easy**).

---

## Quick Setup (5 Minutes)

### Step 1: Sign Up for Resend (Free)

1. Go to [resend.com](https://resend.com)
2. Click **"Get Started"** (it's free - 100 emails/day, 3,000/month)
3. Sign up with your email or GitHub

### Step 2: Get Your API Key

1. After signing in, go to **API Keys** in the sidebar
2. Click **"Create API Key"**
3. Give it a name like `Salon Bookings`
4. Click **Create**
5. **Copy the API key** (starts with `re_...`)

### Step 3: Add to Your Project

1. Open your `.env.local` file (in your project root)
2. Add these two lines:

```bash
# Email service (Resend)
RESEND_API_KEY=re_your_key_here_paste_it
EMAIL_FROM=Salon Bookings <bookings@yourdomain.com>
```

3. Replace `re_your_key_here_paste_it` with your actual API key
4. Replace `bookings@yourdomain.com` with your email (or keep it as-is for now)

### Step 4: Restart Your Server

```bash
# Stop the server (Ctrl + C in terminal)
# Then restart it:
npm run dev
```

---

## ✅ That's It!

Now when you click **"✉️ Remind"** on any booking, it will send a beautiful email reminder to the client.

---

## 📨 What the Email Looks Like

The reminder email includes:
- Elegant salon-style design
- Client's name
- Appointment date (formatted nicely)
- Appointment time
- Professional styling matching your website

---

## 🆓 Resend Free Tier

- **100 emails per day**
- **3,000 emails per month**
- Perfect for small businesses
- No credit card required

---

## 🔧 Troubleshooting

### "Email service not configured" error

- Make sure you added `RESEND_API_KEY` to `.env.local`
- Make sure you restarted the server after adding it
- Make sure the API key starts with `re_`

### Emails not arriving

- Check your spam folder
- Make sure the client's email is correct
- Make sure you verified your domain in Resend (or use their test domain)

---

## 🚀 Optional: Use Your Own Domain

To send emails from `bookings@yourcompany.com`:

1. Go to Resend dashboard
2. Click **Domains**
3. Add your domain
4. Follow their DNS setup instructions
5. Update `EMAIL_FROM` in `.env.local`

For now, you can use Resend's test domain and it will work fine!

---

## Need Help?

If you get stuck, check:
- [Resend Documentation](https://resend.com/docs)
- Your `.env.local` file has the correct key
- You restarted the server after adding the key
