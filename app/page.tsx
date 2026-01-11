'use client';

// Public booking page - the main page where customers book appointments

import { useState, useEffect } from 'react';
import { createBooking, getAllBookings } from '@/lib/bookings';
import { Booking } from '@/lib/types';

export default function BookingPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [bookedDates, setBookedDates] = useState<string[]>([]);
  const [bookedTimesForDate, setBookedTimesForDate] = useState<string[]>([]);

  // Fetch all bookings to check availability
  useEffect(() => {
    fetchBookings();
  }, []);

  // Update booked times when date changes
  useEffect(() => {
    if (date) {
      updateBookedTimesForDate(date);
    }
  }, [date]);

  const fetchBookings = async () => {
    try {
      const bookings = await getAllBookings();
      // Extract unique dates that have bookings
      const dates = [...new Set(bookings.map((b: Booking) => b.date))];
      setBookedDates(dates);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const updateBookedTimesForDate = async (selectedDate: string) => {
    try {
      const bookings = await getAllBookings();
      // Get all times booked for this specific date
      const times = bookings
        .filter((b: Booking) => b.date === selectedDate)
        .map((b: Booking) => b.time);
      setBookedTimesForDate(times);
    } catch (error) {
      console.error('Error fetching booked times:', error);
    }
  };

  // Check if a date is fully booked (all time slots taken)
  const isDateFullyBooked = (checkDate: string): boolean => {
    return bookedDates.includes(checkDate);
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    // Basic validation
    if (!name || !email || !date || !time) {
      setMessage('Please fill in all fields');
      setLoading(false);
      return;
    }

    try {
      // Create the booking in database
      await createBooking({ name, email, date, time });
      
      // Success! Clear form and show message
      setMessage('✅ Booking successful! We\'ll see you soon.');
      setName('');
      setEmail('');
      setDate('');
      setTime('');
      setBookedTimesForDate([]);
      // Refresh bookings
      fetchBookings();
    } catch (error) {
      console.error('Error creating booking:', error);
      setMessage('❌ Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Available time slots
  const timeSlots = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '01:00 PM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM',
    '05:00 PM',
  ];

  return (
    <div className="min-h-screen" style={{ background: '#FAF7F2' }}>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-[#E8E4DF] to-[#FAF7F2] py-20 px-4 mb-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-4">
            <span className="text-[#C9A66B] text-sm uppercase tracking-[3px] font-medium">
              Luxury & Elegance
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl font-serif mb-6" style={{ 
            fontFamily: "'Playfair Display', serif",
            color: '#111111',
            fontWeight: 600,
            letterSpacing: '1px'
          }}>
            Book Your Experience
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto" style={{
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 300,
            letterSpacing: '0.5px'
          }}>
            Indulge in our signature treatments tailored to your needs
          </p>
          <div className="h-px w-32 mx-auto" style={{ background: '#C9A66B' }}></div>
        </div>
      </div>

      {/* Booking Form Section */}
      <div className="max-w-xl mx-auto px-4 pb-20">

        {/* Booking Form */}
        <div className="bg-white rounded-2xl p-12 shadow-xl" style={{
          boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
          border: '1px solid #E8E4DF'
        }}>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-serif mb-2" style={{
              fontFamily: "'Playfair Display', serif",
              color: '#111111'
            }}>
              Reserve Your Time
            </h2>
            <p className="text-gray-500 text-sm" style={{ letterSpacing: '1px' }}>
              Select your preferred date and time
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Input */}
            <div>
              <label htmlFor="name" className="block text-xs font-medium mb-2" style={{ 
                color: '#111111',
                letterSpacing: '2px',
                textTransform: 'uppercase'
              }}>
                Your Name
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-5 py-4 rounded-xl focus:outline-none"
                style={{
                  border: '1.5px solid #E8E4DF',
                  background: '#FEFDFB',
                  color: '#111111',
                  fontSize: '15px',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#C9A66B'}
                onBlur={(e) => e.target.style.borderColor = '#E8E4DF'}
                placeholder="Enter your full name"
                required
              />
            </div>

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-xs font-medium mb-2" style={{ 
                color: '#111111',
                letterSpacing: '2px',
                textTransform: 'uppercase'
              }}>
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-4 rounded-xl focus:outline-none"
                style={{
                  border: '1.5px solid #E8E4DF',
                  background: '#FEFDFB',
                  color: '#111111',
                  fontSize: '15px',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#C9A66B'}
                onBlur={(e) => e.target.style.borderColor = '#E8E4DF'}
                placeholder="your@email.com"
                required
              />
            </div>

            {/* Date Input */}
            <div>
              <label htmlFor="date" className="block text-xs font-medium mb-2" style={{ 
                color: '#111111',
                letterSpacing: '2px',
                textTransform: 'uppercase'
              }}>
                Select Date
              </label>
              <input
                type="date"
                id="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-5 py-4 rounded-xl focus:outline-none"
                style={{
                  border: '1.5px solid #E8E4DF',
                  background: '#FEFDFB',
                  color: '#111111',
                  fontSize: '15px',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#C9A66B'}
                onBlur={(e) => e.target.style.borderColor = '#E8E4DF'}
                required
              />
              {date && bookedTimesForDate.length > 0 && (
                <p className="mt-3 text-xs" style={{ color: '#C9A66B', letterSpacing: '0.5px' }}>
                  {bookedTimesForDate.length} time slot(s) already reserved for this date
                </p>
              )}
            </div>

            {/* Time Selection */}
            <div>
              <label htmlFor="time" className="block text-xs font-medium mb-2" style={{ 
                color: '#111111',
                letterSpacing: '2px',
                textTransform: 'uppercase'
              }}>
                Select Time
              </label>
              <select
                id="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-5 py-4 rounded-xl focus:outline-none appearance-none"
                style={{
                  border: '1.5px solid #E8E4DF',
                  background: '#FEFDFB',
                  color: '#111111',
                  fontSize: '15px',
                  transition: 'all 0.3s ease',
                  backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23C9A66B' d='M6 9L1 4h10z'/%3E%3C/svg%3E\")",
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 1.25rem center'
                }}
                onFocus={(e) => e.target.style.borderColor = '#C9A66B'}
                onBlur={(e) => e.target.style.borderColor = '#E8E4DF'}
                required
              >
                <option value="">Choose your preferred time</option>
                {timeSlots.map((slot) => {
                  const isBooked = bookedTimesForDate.includes(slot);
                  return (
                    <option 
                      key={slot} 
                      value={slot}
                      disabled={isBooked}
                      style={{ color: isBooked ? '#999' : '#111111' }}
                    >
                      {slot} {isBooked ? '(Unavailable)' : ''}
                    </option>
                  );
                })}
              </select>
              {date && bookedTimesForDate.length === timeSlots.length && (
                <p className="mt-3 text-sm rounded-lg p-4" style={{
                  background: '#FFF5E6',
                  color: '#111111',
                  border: '1px solid #E5D5B7'
                }}>
                  ⚠️ All time slots are fully booked for this date. Please choose another date.
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 rounded-xl font-medium uppercase tracking-[2px] text-sm mt-10 disabled:cursor-not-allowed"
              style={{
                background: loading ? '#D4D4D4' : '#C9A66B',
                color: '#FFFFFF',
                boxShadow: '0 4px 15px rgba(201, 166, 107, 0.3)',
                transition: 'all 0.3s ease',
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 500
              }}
              onMouseEnter={(e) => !loading && (e.currentTarget.style.background = '#B8956A')}
              onMouseLeave={(e) => !loading && (e.currentTarget.style.background = '#C9A66B')}
            >
              {loading ? 'Confirming...' : 'Confirm Reservation'}
            </button>
          </form>

          {/* Status Message */}
          {message && (
            <div className="mt-6 p-6 rounded-xl text-center" style={{
              background: message.includes('✅') ? '#F0F8F0' : '#FFF5F5',
              border: message.includes('✅') ? '1.5px solid #C9A66B' : '1.5px solid #E8B4B4',
              color: '#111111'
            }}>
              <p className="font-medium" style={{ 
                fontFamily: "'Montserrat', sans-serif",
                letterSpacing: '0.5px'
              }}>
                {message}
              </p>
            </div>
          )}
        </div>

        {/* Admin Link */}
        <div className="text-center mt-12">
          <a 
            href="/admin" 
            className="text-xs font-medium transition-colors inline-block"
            style={{
              color: '#999',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              textDecoration: 'none',
              borderBottom: '1px solid transparent'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#C9A66B';
              e.currentTarget.style.borderBottomColor = '#C9A66B';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#999';
              e.currentTarget.style.borderBottomColor = 'transparent';
            }}
          >
            Staff Access
          </a>
        </div>
      </div>
    </div>
  );
}
