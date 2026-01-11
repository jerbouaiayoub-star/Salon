# ⚡ SETUP WIZARD - Fix the Booking Error

## 🔴 Current Problem
When you try to make a booking, you get: **"❌ Something went wrong. Please try again."**

## 🔍 Why This Happens
The app is trying to save bookings to a database, but:
1. ❌ No Supabase credentials configured (no `.env.local` file)
2. ❌ No Supabase project created yet
3. ❌ No database table exists

## ✅ The Solution (Follow These Steps)

---

### STEP 1: Create a Supabase Account (2 minutes)

1. Go to **https://supabase.com**
2. Click **"Start your project"**
3. Sign up with GitHub, Google, or Email
4. Verify your email if needed

---

### STEP 2: Create Your Project (3 minutes)

1. Click **"New Project"**
2. Fill in:
   - **Name:** `booking-app` (or any name you want)
   - **Database Password:** Create a strong password (SAVE THIS!)
   - **Region:** Choose closest to you
3. Click **"Create new project"**
4. ⏳ Wait 2-3 minutes while it sets up

---

### STEP 3: Create the Database Table (1 minute)

1. In your Supabase project, click **"SQL Editor"** (left sidebar)
2. Click **"New query"**
3. Open the file `database-schema.sql` in your code editor
4. **Copy ALL the SQL** from that file
5. **Paste it** into the Supabase SQL Editor
6. Click **"Run"** (or press Cmd/Ctrl + Enter)
7. You should see: ✅ **"Success. No rows returned"**

---

### STEP 4: Get Your API Keys (1 minute)

1. In Supabase, click the **Settings icon** (⚙️) at the bottom left
2. Click **"API"** in the settings menu
3. Find these two values:

   **A) Project URL**
   - Look for "Project URL"
   - Copy the URL (looks like: `https://xxxxx.supabase.co`)

   **B) anon public key**
   - Look for "Project API keys"
   - Find "anon" "public"
   - Click "Reveal" then copy the long key (starts with `eyJ...`)

---

### STEP 5: Configure Your App (2 minutes)

#### Option A: Use Terminal
```bash
cd /Users/aj/Desktop/cursortest/booking-saas

# Create the .env.local file
cat > .env.local << 'EOF'
NEXT_PUBLIC_SUPABASE_URL=paste-your-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=paste-your-key-here
EOF
```

#### Option B: Manual Creation
1. Open your project folder in a code editor
2. Create a new file called `.env.local` (in the root folder)
3. Add these two lines:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
4. Replace with YOUR actual values from Step 4
5. Save the file

---

### STEP 6: Restart Your App (30 seconds)

1. Stop the running server (Ctrl+C in terminal)
2. Start it again:
```bash
npm run dev
```
3. Open http://localhost:3001 (or whatever port it shows)

---

### STEP 7: Test It! (1 minute)

1. **Test Booking:**
   - Go to http://localhost:3001
   - Fill out the booking form
   - Select a date and time
   - Enter name and email
   - Click "Book Appointment"
   - You should see: ✅ **"Booking successful! We'll see you soon."**

2. **Create Admin Account:**
   - In Supabase, go to **Authentication → Users**
   - Click **"Add user" → "Create new user"**
   - Enter your email and password
   - Click "Create user"

3. **Test Admin Login:**
   - Go to http://localhost:3001/admin
   - Login with your email/password
   - You should see your booking in the dashboard!

---

## 🎉 Success!

If you completed all steps, your booking system should now be fully working!

---

## 🆘 Troubleshooting

### "Something went wrong" still appears
- ✅ Check your `.env.local` file exists in the root folder
- ✅ Make sure the values are correct (no extra spaces)
- ✅ Restart the dev server after creating `.env.local`

### Can't login to admin
- ✅ Did you create a user in Supabase Authentication?
- ✅ Check email/password are correct
- ✅ Make sure you created the user in the correct Supabase project

### Booking page is blank
- ✅ Check the terminal for errors
- ✅ Make sure the dev server is running

---

## 📋 Quick Checklist

- [ ] Supabase account created
- [ ] Supabase project created
- [ ] Database table created (ran SQL)
- [ ] Got Project URL
- [ ] Got anon key
- [ ] Created `.env.local` file
- [ ] Added both credentials to `.env.local`
- [ ] Restarted dev server
- [ ] Tested booking - Success!
- [ ] Created admin user in Supabase
- [ ] Tested admin login - Success!

---

## 🎯 What's Next?

Once everything works:
- Customize the styling
- Deploy to Vercel (see SETUP.md)
- Share with your first customers!

---

**Need more help?** Open `HOW-TO-CREATE-ADMIN.md` for admin account help.
