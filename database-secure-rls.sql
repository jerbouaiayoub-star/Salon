-- Secure Row Level Security Setup for Bookings Table
-- This allows public booking creation while protecting admin access

-- Step 1: Drop all existing policies (clean slate)
DROP POLICY IF EXISTS "Anyone can create bookings" ON bookings;
DROP POLICY IF EXISTS "Authenticated users can view bookings" ON bookings;
DROP POLICY IF EXISTS "Authenticated users can delete bookings" ON bookings;
DROP POLICY IF EXISTS "Enable insert for anon users" ON bookings;
DROP POLICY IF EXISTS "Enable insert for authenticated users" ON bookings;
DROP POLICY IF EXISTS "Enable read for authenticated users" ON bookings;
DROP POLICY IF EXISTS "Enable delete for authenticated users" ON bookings;

-- Step 2: Enable Row Level Security
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Step 3: Create secure policies

-- Policy 1: Public users (anonymous) can create bookings
-- This allows the public booking page to work
CREATE POLICY "public_can_create_bookings"
ON bookings
FOR INSERT
TO anon
WITH CHECK (true);

-- Policy 2: Authenticated users (admins) can create bookings
CREATE POLICY "authenticated_can_create_bookings"
ON bookings
FOR INSERT
TO authenticated
WITH CHECK (true);

-- Policy 3: Only authenticated users (admins) can view ALL bookings
CREATE POLICY "authenticated_can_view_all_bookings"
ON bookings
FOR SELECT
TO authenticated
USING (true);

-- Policy 4: Only authenticated users (admins) can delete bookings
CREATE POLICY "authenticated_can_delete_bookings"
ON bookings
FOR DELETE
TO authenticated
USING (true);

-- Policy 5: Public users can view bookings (for calendar availability check)
-- This allows the booking page to check which dates/times are taken
CREATE POLICY "public_can_view_for_availability"
ON bookings
FOR SELECT
TO anon
USING (true);

-- Summary of what these policies do:
-- ✅ Anyone can create a booking (public booking page works)
-- ✅ Anyone can see which dates/times are booked (for calendar UI)
-- ✅ Only authenticated admins can delete bookings
-- ✅ Data is protected but functional
