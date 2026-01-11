# ⚡ Quick Start Guide

## What You Need to Do Right Now

### 1️⃣ Set Up Supabase (5 minutes)

1. Go to **https://supabase.com** → Sign up/Login
2. Create a new project (any name you want)
3. Wait for it to initialize

### 2️⃣ Create the Database Table

1. In Supabase, click **SQL Editor** (left sidebar)
2. Click "New query"
3. Copy ALL the SQL from `database-schema.sql` file
4. Paste it and click **Run**
5. You should see "Success. No rows returned"

### 3️⃣ Create Your Admin Account

1. In Supabase, click **Authentication** (left sidebar)
2. Click "Add user" button
3. Select "Create new user"
4. Enter YOUR email and password (you'll use this to login)
5. Click "Create user"

### 4️⃣ Get Your API Keys

1. In Supabase, click the **Settings** icon (bottom left)
2. Click **API**
3. Find these two values:
   - **Project URL** (like: https://xxxxx.supabase.co)
   - **anon public** key (long string starting with eyJ)

### 5️⃣ Configure Your App

1. In your project folder, create a new file called `.env.local`
2. Add these two lines (replace with YOUR values):

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 6️⃣ Run the App

```bash
npm run dev
```

Open **http://localhost:3000** in your browser!

## ✅ Testing It Works

1. **Test Public Booking**:
   - Go to http://localhost:3000
   - Fill out the form
   - Click "Book Appointment"
   - You should see "✅ Booking successful!"

2. **Test Admin Dashboard**:
   - Go to http://localhost:3000/admin
   - Login with the email/password you created in step 3
   - You should see your booking in the table!
   - Try deleting it

## 🎉 That's It!

Your booking system is now running locally. 

### Next Steps:
- Customize the styling
- Deploy to Vercel (see SETUP.md)
- Share the link with customers!

## ⚠️ Common Issues

**"Network request failed" error?**
- Check your `.env.local` file exists and has the correct values
- Restart the dev server (`npm run dev`)

**Can't login to admin?**
- Make sure you created a user in Supabase Authentication
- Check email/password are correct

**Bookings not showing?**
- Did you run the SQL to create the bookings table?
- Check the browser console for errors

---

Need more help? See the full [SETUP.md](./SETUP.md) guide!
