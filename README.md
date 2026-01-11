# 📅 Appointment Booking SaaS

A minimal, clean, and easy-to-understand appointment booking system built for small businesses like barbers, coaches, and gyms.

## ✨ Features

- **Public Booking Page**: Customers can book appointments by selecting date, time, and entering their details
- **Admin Dashboard**: Protected admin area to view and manage all bookings
- **Secure Authentication**: Email/password login powered by Supabase Auth
- **Modern UI**: Clean and responsive design with Tailwind CSS
- **Type-Safe**: Built with TypeScript for better code quality

## 🛠️ Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Supabase** (Database + Auth)

## 🚀 Quick Start

See [SETUP.md](./SETUP.md) for detailed setup instructions.

```bash
# 1. Install dependencies
npm install

# 2. Set up your .env.local file with Supabase credentials
# (See SETUP.md for details)

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app!

## 📸 Screenshots

### Public Booking Page
Clean and intuitive interface for customers to book appointments.

### Admin Dashboard
Simple table view of all bookings with delete functionality.

## 📖 Documentation

- [Setup Guide](./SETUP.md) - Complete setup instructions
- [Database Schema](./database-schema.sql) - SQL to create the bookings table

## 🎯 Project Structure

```
booking-saas/
├── app/                  # Next.js App Router pages
│   ├── page.tsx         # Public booking page
│   └── admin/           # Admin pages
├── lib/                 # Utility functions
│   ├── supabase.ts     # Supabase client
│   ├── types.ts        # TypeScript types
│   └── bookings.ts     # Database queries
└── middleware.ts       # Route protection
```

## 🔐 Security

- Environment variables are never committed to git
- Row Level Security (RLS) enabled in Supabase
- Admin routes protected by authentication
- Supabase handles all auth securely

## 🚢 Deploy to Production

This app is ready to deploy to [Vercel](https://vercel.com) in just a few clicks:

1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy!

See [SETUP.md](./SETUP.md) for detailed deployment instructions.

## 💡 Future Enhancements

Some ideas to extend this app:
- Email notifications for new bookings
- Calendar view for admin
- Service type selection
- Multiple time zones support
- Booking cancellation feature
- Customer dashboard to manage their bookings

## 📝 License

MIT License - feel free to use this for your own projects!

## 🤝 Contributing

This is a beginner-friendly learning project. Feel free to fork and customize it for your needs!

---

Built with ❤️ as a learning project for building full-stack SaaS applications.
