// Supabase client configuration
// This file sets up the connection to your Supabase database

import { createClient } from '@supabase/supabase-js';

// Get environment variables with fallback values for build time
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

// Create and export the Supabase client
// This client can be used throughout the app to interact with the database
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
