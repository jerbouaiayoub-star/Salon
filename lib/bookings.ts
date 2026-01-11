// Database queries for bookings
// All Supabase operations related to bookings are centralized here

import { supabase } from './supabase';
import { Booking } from './types';

// Create a new booking
export async function createBooking(data: {
  name: string;
  email: string;
  date: string;
  time: string;
}) {
  const { data: booking, error } = await supabase
    .from('bookings')
    .insert([data])
    .select()
    .single();

  if (error) throw error;
  return booking;
}

// Get all bookings (for admin dashboard)
export async function getAllBookings(): Promise<Booking[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('date', { ascending: true })
    .order('time', { ascending: true });

  if (error) throw error;
  return data || [];
}

// Delete a booking by ID
export async function deleteBooking(id: string) {
  const { error } = await supabase
    .from('bookings')
    .delete()
    .eq('id', id);

  if (error) throw error;
}
