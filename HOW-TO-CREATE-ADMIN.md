# 🚨 HOW TO CREATE YOUR ADMIN ACCOUNT

## The Issue
You're trying to login to the admin dashboard, but you need to create an admin account first!

## ⚠️ Why There's No Sign-Up Button

**This is intentional for security!** 

If there was a public sign-up button on the admin page, anyone could create an admin account and access your bookings. That would be a major security issue!

## ✅ The Correct Way to Create Admin Accounts

Admin accounts are created **manually** in your Supabase dashboard. Here's how:

### Step 1: Go to Supabase
1. Visit https://supabase.com
2. Sign in to your account
3. Open your project

### Step 2: Create Admin User
1. Click **"Authentication"** in the left sidebar (looks like a key icon)
2. Click **"Users"** tab
3. Click the **"Add user"** button (top right)
4. Select **"Create new user"**
5. Enter:
   - **Email:** your email address (you'll use this to login)
   - **Password:** a strong password (you'll use this to login)
6. Click **"Create user"**

### Step 3: Login
1. Go back to your app at http://localhost:3001/admin
2. Enter the email and password you just created
3. Click "Sign In"
4. You should now see your admin dashboard! 🎉

---

## 🔒 Security Benefits

This approach ensures:
- ✅ Only YOU can create admin accounts
- ✅ No one can self-register as admin
- ✅ You control who has access to customer data
- ✅ Better security for your business

---

## 💡 For Multiple Admins

If you want to add more admin users later (employees, partners, etc.):
1. Go back to Supabase → Authentication → Users
2. Click "Add user" again
3. Create another account with their email
4. Share the credentials with them securely

---

## 📝 Summary

**Public Users (Customers):** Can book appointments without signing up ✅  
**Admin Users (You):** Must be created manually in Supabase for security ✅

This is how professional SaaS applications handle admin access!
