'use client';

// Admin Dashboard - view and manage all bookings

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { getAllBookings, deleteBooking } from '@/lib/bookings';
import { Booking } from '@/lib/types';

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [sending, setSending] = useState<string | null>(null);
  const router = useRouter();

  // Check if user is authenticated
  useEffect(() => {
    checkAuth();
    loadBookings();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      // Not logged in, redirect to login
      router.push('/admin');
    }
  };

  // Load all bookings from database
  const loadBookings = async () => {
    try {
      const data = await getAllBookings();
      setBookings(data);
    } catch (error) {
      console.error('Error loading bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle delete booking
  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this booking?')) {
      return;
    }

    setDeleting(id);
    try {
      await deleteBooking(id);
      // Remove from state
      setBookings(bookings.filter((b) => b.id !== id));
    } catch (error) {
      console.error('Error deleting booking:', error);
      alert('Failed to delete booking');
    } finally {
      setDeleting(null);
    }
  };

  // Handle send reminder
  const handleSendReminder = async (booking: Booking) => {
    setSending(booking.id);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      const response = await fetch('/api/send-reminder', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`,
        },
        body: JSON.stringify({
          bookingId: booking.id,
          name: booking.name,
          email: booking.email,
          date: booking.date,
          time: booking.time,
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert(`✅ Reminder sent to ${booking.name}!`);
      } else if (data.instructions) {
        alert(`⚠️ ${data.error}\n\n${data.instructions}`);
      } else {
        alert(`❌ Failed to send reminder: ${data.error}`);
      }
    } catch (error) {
      console.error('Error sending reminder:', error);
      alert('❌ Failed to send reminder');
    } finally {
      setSending(null);
    }
  };

  // Handle logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin');
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen" style={{ background: '#FAF7F2' }}>
      {/* Header */}
      <header style={{ 
        background: 'linear-gradient(135deg, #E8E4DF 0%, #FAF7F2 100%)',
        borderBottom: '1px solid #E8E4DF'
      }}>
        <div className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <div className="mb-2">
              <span className="text-[#C9A66B] text-xs uppercase tracking-[3px] font-medium">
                Staff Portal
              </span>
            </div>
            <h1 className="text-4xl font-serif" style={{ 
              fontFamily: "'Playfair Display', serif",
              color: '#111111',
              fontWeight: 600
            }}>
              Reservations Dashboard
            </h1>
            <p className="mt-2 text-gray-600" style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '15px',
              letterSpacing: '0.5px'
            }}>
              Manage client appointments
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => router.push('/admin/analytics')}
              className="px-6 py-3 rounded-xl font-medium uppercase tracking-[2px] text-xs transition-all"
              style={{
                background: 'linear-gradient(135deg, #C9A66B 0%, #E5D5B7 100%)',
                color: '#FFFFFF',
                border: 'none',
                fontFamily: "'Montserrat', sans-serif",
                boxShadow: '0 2px 10px rgba(201, 166, 107, 0.25)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(201, 166, 107, 0.35)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 10px rgba(201, 166, 107, 0.25)';
              }}
            >
              📊 Analytics
            </button>
            <button
              onClick={handleLogout}
              className="px-6 py-3 rounded-xl font-medium uppercase tracking-[2px] text-xs transition-all"
              style={{
                background: '#FFFFFF',
                color: '#111111',
                border: '1.5px solid #E8E4DF',
                fontFamily: "'Montserrat', sans-serif"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#C9A66B';
                e.currentTarget.style.color = '#C9A66B';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#E8E4DF';
                e.currentTarget.style.color = '#111111';
              }}
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12" style={{
              borderTop: '3px solid #C9A66B',
              borderRight: '3px solid #C9A66B',
              borderBottom: '3px solid #C9A66B',
              borderLeft: '3px solid transparent'
            }}></div>
            <p className="mt-6 text-gray-600 font-medium" style={{
              fontFamily: "'Montserrat', sans-serif",
              letterSpacing: '0.5px'
            }}>
              Loading reservations...
            </p>
          </div>
        ) : bookings.length === 0 ? (
          <div className="bg-white rounded-2xl p-16 text-center" style={{
            border: '1px solid #E8E4DF',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
          }}>
            <p className="text-xl font-serif mb-2" style={{
              fontFamily: "'Playfair Display', serif",
              color: '#111111'
            }}>
              No Reservations Yet
            </p>
            <p className="text-gray-500" style={{ fontSize: '15px' }}>
              Client bookings will appear here
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl overflow-hidden" style={{
            border: '1px solid #E8E4DF',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
          }}>
            {/* Bookings Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead style={{ 
                  background: 'linear-gradient(135deg, #E8E4DF 0%, #E5D5B7 100%)',
                  borderBottom: '2px solid #C9A66B'
                }}>
                  <tr>
                    <th className="px-6 py-5 text-left text-xs font-semibold uppercase tracking-[2px]" style={{
                      color: '#111111',
                      fontFamily: "'Montserrat', sans-serif"
                    }}>
                      Client Name
                    </th>
                    <th className="px-6 py-5 text-left text-xs font-semibold uppercase tracking-[2px]" style={{
                      color: '#111111',
                      fontFamily: "'Montserrat', sans-serif"
                    }}>
                      Contact
                    </th>
                    <th className="px-6 py-5 text-left text-xs font-semibold uppercase tracking-[2px]" style={{
                      color: '#111111',
                      fontFamily: "'Montserrat', sans-serif"
                    }}>
                      Date
                    </th>
                    <th className="px-6 py-5 text-left text-xs font-semibold uppercase tracking-[2px]" style={{
                      color: '#111111',
                      fontFamily: "'Montserrat', sans-serif"
                    }}>
                      Time
                    </th>
                    <th className="px-6 py-5 text-left text-xs font-semibold uppercase tracking-[2px]" style={{
                      color: '#111111',
                      fontFamily: "'Montserrat', sans-serif"
                    }}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white" style={{ borderTop: '1px solid #E8E4DF' }}>
                  {bookings.map((booking, index) => (
                    <tr key={booking.id} className="transition-colors" style={{
                      borderBottom: index !== bookings.length - 1 ? '1px solid #F5F3EF' : 'none'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#FEFDFB'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                    >
                      <td className="px-6 py-6 whitespace-nowrap">
                        <div className="text-sm font-semibold" style={{ 
                          color: '#111111',
                          fontFamily: "'Montserrat', sans-serif"
                        }}>
                          {booking.name}
                        </div>
                      </td>
                      <td className="px-6 py-6 whitespace-nowrap">
                        <div className="text-sm" style={{ color: '#666' }}>
                          {booking.email}
                        </div>
                      </td>
                      <td className="px-6 py-6 whitespace-nowrap">
                        <div className="text-sm font-medium" style={{ color: '#111111' }}>
                          {formatDate(booking.date)}
                        </div>
                      </td>
                      <td className="px-6 py-6 whitespace-nowrap">
                        <div className="text-sm font-medium inline-block px-3 py-1 rounded-full" style={{ 
                          color: '#C9A66B',
                          background: '#FFF8EF',
                          border: '1px solid #E5D5B7'
                        }}>
                          {booking.time}
                        </div>
                      </td>
                      <td className="px-6 py-6 whitespace-nowrap">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleSendReminder(booking)}
                            disabled={sending === booking.id}
                            className="text-xs font-medium uppercase tracking-[1px] px-4 py-2 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            style={{
                              color: '#C9A66B',
                              border: '1px solid #C9A66B',
                              background: 'white',
                              fontFamily: "'Montserrat', sans-serif"
                            }}
                            onMouseEnter={(e) => !sending && (e.currentTarget.style.background = '#C9A66B', e.currentTarget.style.color = 'white')}
                            onMouseLeave={(e) => !sending && (e.currentTarget.style.background = 'white', e.currentTarget.style.color = '#C9A66B')}
                          >
                            {sending === booking.id ? '✉️...' : '✉️ Remind'}
                          </button>
                          <button
                            onClick={() => handleDelete(booking.id)}
                            disabled={deleting === booking.id}
                            className="text-xs font-medium uppercase tracking-[1px] px-4 py-2 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            style={{
                              color: '#999',
                              border: '1px solid #E8E4DF',
                              background: 'white',
                              fontFamily: "'Montserrat', sans-serif"
                            }}
                            onMouseEnter={(e) => !deleting && (e.currentTarget.style.borderColor = '#E8B4B4', e.currentTarget.style.color = '#DC2626')}
                            onMouseLeave={(e) => !deleting && (e.currentTarget.style.borderColor = '#E8E4DF', e.currentTarget.style.color = '#999')}
                          >
                            {deleting === booking.id ? 'Removing...' : 'Remove'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Total Count */}
            <div className="px-6 py-5" style={{
              background: 'linear-gradient(135deg, #E8E4DF 0%, #E5D5B7 100%)',
              borderTop: '2px solid #C9A66B'
            }}>
              <p className="text-sm font-medium uppercase tracking-[2px]" style={{
                color: '#111111',
                fontFamily: "'Montserrat', sans-serif"
              }}>
                Total Reservations: <span className="font-bold" style={{ color: '#C9A66B' }}>{bookings.length}</span>
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
