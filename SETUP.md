# 🚀 Appointment Booking SaaS - Setup Guide

A simple and clean appointment booking system for small businesses.

## 📋 Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works!)

## 🛠️ Setup Instructions

### 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project"
3. Create a new project
4. Wait for it to finish setting up (2-3 minutes)

### 2. Set Up the Database

1. In your Supabase project, go to the **SQL Editor**
2. Create a new query
3. Copy and paste the SQL from `database-schema.sql` (in this folder)
4. Click **Run** to create the bookings table

### 3. Create an Admin User

1. In Supabase, go to **Authentication** → **Users**
2. Click "Add user" → "Create new user"
3. Enter your admin email and password
4. Click "Create user"

This will be your login for the admin dashboard.

### 4. Get Your Supabase Credentials

1. In Supabase, go to **Project Settings** → **API**
2. Copy your:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public key** (long string starting with `eyJ...`)

### 5. Configure Environment Variables

1. In your project folder, create a file named `.env.local`
2. Add your credentials:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

Replace the values with your actual Supabase credentials from step 4.

### 6. Install Dependencies & Run

```bash
# Install all packages
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

## 🎯 Using the App

### Public Booking Page (/)
- Customers can select a date and time
- Enter their name and email
- Submit to book an appointment

### Admin Dashboard (/admin)
- Login with the email/password you created in Supabase
- View all bookings in a table
- Delete bookings if needed
- Logout when done

## 📦 Project Structure

```
booking-saas/
├── app/
│   ├── page.tsx                    # Public booking page
│   └── admin/
│       ├── page.tsx                # Admin login
│       └── dashboard/
│           └── page.tsx            # Admin dashboard
├── lib/
│   ├── supabase.ts                # Supabase client setup
│   ├── types.ts                   # TypeScript types
│   └── bookings.ts                # Database queries
├── middleware.ts                  # Route protection
└── .env.local                     # Your credentials (create this!)
```

## 🚀 Deploying to Production

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Add your environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Click "Deploy"

Your app will be live in minutes!

## 🔒 Security Notes

- The `.env.local` file is automatically ignored by git (never commit it!)
- The Supabase anon key is safe to use in the browser
- Admin authentication is handled by Supabase Auth
- Row Level Security (RLS) in Supabase adds extra protection

## 💡 Customization Ideas

- Add email confirmations
- Add time slot availability checking
- Add service selection (haircut, massage, etc.)
- Add calendar view for bookings
- Add customer phone number field
- Add booking cancellation feature

## ❓ Troubleshooting

**Can't log in to admin?**
- Make sure you created a user in Supabase Authentication
- Check that your email/password are correct

**Bookings not saving?**
- Verify your `.env.local` file has the correct credentials
- Check that the bookings table was created in Supabase
- Look at the browser console for error messages

**App won't start?**
- Run `npm install` to ensure all packages are installed
- Make sure Node.js 18+ is installed

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

Built with ❤️ using Next.js, TypeScript, Tailwind CSS, and Supabase
