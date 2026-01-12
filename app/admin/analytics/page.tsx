'use client';

// Analytics Dashboard - Beautiful insights for admin

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { getAllBookings } from '@/lib/bookings';
import { Booking } from '@/lib/types';
import {
  getBookingsByDayOfWeek,
  getBookingsByTimeSlot,
  getCurrentMonthBookings,
  getUpcomingBookings,
  getBusiestDay,
  getBusiestTime,
  getBookingsTrend
} from '@/lib/analytics';

export default function AnalyticsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
    loadData();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      router.push('/admin');
    }
  };

  const loadData = async () => {
    try {
      const data = await getAllBookings();
      setBookings(data);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#FAF7F2' }}>
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12" style={{
            borderTop: '3px solid #C9A66B',
            borderRight: '3px solid #C9A66B',
            borderBottom: '3px solid #C9A66B',
            borderLeft: '3px solid transparent'
          }}></div>
          <p className="mt-4 text-gray-600">Loading insights...</p>
        </div>
      </div>
    );
  }

  const currentMonthBookings = getCurrentMonthBookings(bookings);
  const upcomingCount = getUpcomingBookings(bookings);
  const busiestDay = getBusiestDay(bookings);
  const busiestTime = getBusiestTime(bookings);
  const dayStats = getBookingsByDayOfWeek(bookings);
  const timeStats = getBookingsByTimeSlot(bookings);
  const trendData = getBookingsTrend(bookings);

  // Find max values for bar chart scaling
  const maxDayCount = Math.max(...dayStats.map(d => d.count), 1);
  const maxTimeCount = Math.max(...timeStats.map(t => t.count), 1);
  const maxTrendCount = Math.max(...trendData.map(t => t.count), 1);

  return (
    <div className="min-h-screen" style={{ background: '#FAF7F2' }}>
      {/* Header */}
      <header style={{ 
        background: 'linear-gradient(135deg, #E8E4DF 0%, #FAF7F2 100%)',
        borderBottom: '1px solid #E8E4DF'
      }}>
        <div className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <div className="mb-2">
                <span className="text-[#C9A66B] text-xs uppercase tracking-[3px] font-medium">
                  Insights & Analytics
                </span>
              </div>
              <h1 className="text-4xl font-serif" style={{ 
                fontFamily: "'Playfair Display', serif",
                color: '#111111',
                fontWeight: 600
              }}>
                Business Intelligence
              </h1>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => router.push('/admin/dashboard')}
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
                Dashboard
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
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Bookings */}
          <div className="bg-white rounded-2xl p-6" style={{
            border: '1px solid #E8E4DF',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
          }}>
            <div className="text-xs uppercase tracking-[2px] mb-2" style={{ color: '#C9A66B' }}>
              Total Bookings
            </div>
            <div className="text-4xl font-serif mb-1" style={{ 
              fontFamily: "'Playfair Display', serif",
              color: '#111111'
            }}>
              {bookings.length}
            </div>
            <div className="text-xs text-gray-500">All time</div>
          </div>

          {/* This Month */}
          <div className="bg-white rounded-2xl p-6" style={{
            border: '1px solid #E8E4DF',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
          }}>
            <div className="text-xs uppercase tracking-[2px] mb-2" style={{ color: '#C9A66B' }}>
              This Month
            </div>
            <div className="text-4xl font-serif mb-1" style={{ 
              fontFamily: "'Playfair Display', serif",
              color: '#111111'
            }}>
              {currentMonthBookings.length}
            </div>
            <div className="text-xs text-gray-500">
              {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </div>
          </div>

          {/* Upcoming */}
          <div className="bg-white rounded-2xl p-6" style={{
            border: '1px solid #E8E4DF',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
          }}>
            <div className="text-xs uppercase tracking-[2px] mb-2" style={{ color: '#C9A66B' }}>
              Upcoming
            </div>
            <div className="text-4xl font-serif mb-1" style={{ 
              fontFamily: "'Playfair Display', serif",
              color: '#111111'
            }}>
              {upcomingCount}
            </div>
            <div className="text-xs text-gray-500">Future appointments</div>
          </div>

          {/* Busiest Day */}
          <div className="bg-white rounded-2xl p-6" style={{
            border: '1px solid #E8E4DF',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
          }}>
            <div className="text-xs uppercase tracking-[2px] mb-2" style={{ color: '#C9A66B' }}>
              Peak Day
            </div>
            <div className="text-2xl font-serif mb-1" style={{ 
              fontFamily: "'Playfair Display', serif",
              color: '#111111'
            }}>
              {busiestDay}
            </div>
            <div className="text-xs text-gray-500">Most popular</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Bookings by Day of Week */}
          <div className="bg-white rounded-2xl p-8" style={{
            border: '1px solid #E8E4DF',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
          }}>
            <h3 className="text-xl font-serif mb-6" style={{
              fontFamily: "'Playfair Display', serif",
              color: '#111111'
            }}>
              Bookings by Day of Week
            </h3>
            <div className="space-y-4">
              {dayStats.map((day) => (
                <div key={day.day}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium" style={{ color: '#111111' }}>
                      {day.day}
                    </span>
                    <span className="text-sm" style={{ color: '#C9A66B' }}>
                      {day.count}
                    </span>
                  </div>
                  <div className="h-3 rounded-full overflow-hidden" style={{ background: '#F5F3EF' }}>
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${(day.count / maxDayCount) * 100}%`,
                        background: 'linear-gradient(90deg, #C9A66B 0%, #E5D5B7 100%)'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bookings by Time Slot */}
          <div className="bg-white rounded-2xl p-8" style={{
            border: '1px solid #E8E4DF',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
          }}>
            <h3 className="text-xl font-serif mb-6" style={{
              fontFamily: "'Playfair Display', serif",
              color: '#111111'
            }}>
              Peak Time Slots
            </h3>
            {timeStats.length > 0 ? (
              <div className="space-y-4">
                {timeStats.slice(0, 9).map((slot) => (
                  <div key={slot.time}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium" style={{ color: '#111111' }}>
                        {slot.time}
                      </span>
                      <span className="text-sm" style={{ color: '#C9A66B' }}>
                        {slot.count} booking{slot.count !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <div className="h-3 rounded-full overflow-hidden" style={{ background: '#F5F3EF' }}>
                      <div 
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${(slot.count / maxTimeCount) * 100}%`,
                          background: 'linear-gradient(90deg, #C9A66B 0%, #E5D5B7 100%)'
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No booking data yet</p>
            )}
          </div>
        </div>

        {/* 7-Day Trend */}
        <div className="bg-white rounded-2xl p-8" style={{
          border: '1px solid #E8E4DF',
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
        }}>
          <h3 className="text-xl font-serif mb-6" style={{
            fontFamily: "'Playfair Display', serif",
            color: '#111111'
          }}>
            Last 7 Days Trend
          </h3>
          <div className="flex items-end justify-between h-64 gap-2">
            {trendData.map((day) => (
              <div key={day.date} className="flex-1 flex flex-col items-center">
                <div className="w-full flex-1 flex items-end justify-center">
                  <div 
                    className="w-full rounded-t-xl transition-all duration-500"
                    style={{
                      height: day.count > 0 ? `${(day.count / maxTrendCount) * 100}%` : '4px',
                      background: 'linear-gradient(180deg, #C9A66B 0%, #E5D5B7 100%)',
                      minHeight: day.count > 0 ? '20px' : '4px'
                    }}
                  />
                </div>
                <div className="mt-3 text-center">
                  <div className="text-xs font-medium" style={{ color: '#111111' }}>
                    {day.date}
                  </div>
                  <div className="text-xs mt-1" style={{ color: '#C9A66B' }}>
                    {day.count}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Insights Card */}
        <div className="mt-8 bg-white rounded-2xl p-8" style={{
          border: '1px solid #E8E4DF',
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
          background: 'linear-gradient(135deg, #FEFDFB 0%, #FFF8EF 100%)'
        }}>
          <h3 className="text-xl font-serif mb-4" style={{
            fontFamily: "'Playfair Display', serif",
            color: '#111111'
          }}>
            💡 Key Insights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl" style={{ background: 'white', border: '1px solid #E8E4DF' }}>
              <div className="text-sm font-medium mb-1" style={{ color: '#111111' }}>
                Most Popular Day
              </div>
              <div className="text-lg font-serif" style={{ 
                fontFamily: "'Playfair Display', serif",
                color: '#C9A66B'
              }}>
                {busiestDay}
              </div>
            </div>
            <div className="p-4 rounded-xl" style={{ background: 'white', border: '1px solid #E8E4DF' }}>
              <div className="text-sm font-medium mb-1" style={{ color: '#111111' }}>
                Peak Time Slot
              </div>
              <div className="text-lg font-serif" style={{ 
                fontFamily: "'Playfair Display', serif",
                color: '#C9A66B'
              }}>
                {busiestTime}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
