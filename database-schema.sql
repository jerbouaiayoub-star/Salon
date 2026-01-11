-- Database Schema for Appointment Booking SaaS
-- Run this SQL in your Supabase SQL Editor to create the bookings table

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  date DATE NOT NULL,
  time TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add index for faster date queries
CREATE INDEX IF NOT EXISTS idx_bookings_date ON bookings(date);

-- Add index for faster time queries
CREATE INDEX IF NOT EXISTS idx_bookings_time ON bookings(time);

-- Enable Row Level Security (RLS)
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can insert bookings (public booking page)
CREATE POLICY "Anyone can create bookings"
  ON bookings
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Policy: Only authenticated users can view bookings (admin dashboard)
CREATE POLICY "Authenticated users can view bookings"
  ON bookings
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Only authenticated users can delete bookings (admin dashboard)
CREATE POLICY "Authenticated users can delete bookings"
  ON bookings
  FOR DELETE
  TO authenticated
  USING (true);

-- Optional: Add a comment to the table
COMMENT ON TABLE bookings IS 'Stores all customer appointment bookings';
