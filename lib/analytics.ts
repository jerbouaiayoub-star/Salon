// Analytics functions for admin dashboard
// Calculate statistics from booking data

import { Booking } from './types';

// Get bookings grouped by day of week
export function getBookingsByDayOfWeek(bookings: Booking[]) {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const counts = new Array(7).fill(0);
  
  bookings.forEach(booking => {
    const date = new Date(booking.date);
    const dayIndex = date.getDay();
    counts[dayIndex]++;
  });
  
  return days.map((day, index) => ({
    day,
    count: counts[index]
  }));
}

// Get bookings grouped by time slot
export function getBookingsByTimeSlot(bookings: Booking[]) {
  const timeCounts: { [key: string]: number } = {};
  
  bookings.forEach(booking => {
    const time = booking.time;
    timeCounts[time] = (timeCounts[time] || 0) + 1;
  });
  
  return Object.entries(timeCounts)
    .map(([time, count]) => ({ time, count }))
    .sort((a, b) => a.time.localeCompare(b.time));
}

// Get total bookings for current month
export function getCurrentMonthBookings(bookings: Booking[]) {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  return bookings.filter(booking => {
    const bookingDate = new Date(booking.date);
    return bookingDate.getMonth() === currentMonth && 
           bookingDate.getFullYear() === currentYear;
  });
}

// Get upcoming bookings
export function getUpcomingBookings(bookings: Booking[]) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  
  return bookings.filter(booking => {
    const bookingDate = new Date(booking.date);
    return bookingDate >= now;
  }).length;
}

// Get busiest day
export function getBusiestDay(bookings: Booking[]): string {
  const dayStats = getBookingsByDayOfWeek(bookings);
  const busiest = dayStats.reduce((max, day) => 
    day.count > max.count ? day : max
  );
  return busiest.count > 0 ? busiest.day : 'No data yet';
}

// Get busiest time
export function getBusiestTime(bookings: Booking[]): string {
  const timeStats = getBookingsByTimeSlot(bookings);
  if (timeStats.length === 0) return 'No data yet';
  
  const busiest = timeStats.reduce((max, slot) => 
    slot.count > max.count ? slot : max
  );
  return busiest.time;
}

// Get bookings trend (last 7 days)
export function getBookingsTrend(bookings: Booking[]) {
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date.toISOString().split('T')[0];
  });
  
  return last7Days.map(date => {
    const count = bookings.filter(b => b.date === date).length;
    const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'short' });
    return { date: dayName, count };
  });
}
