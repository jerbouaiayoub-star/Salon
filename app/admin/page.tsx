'use client';

// Admin login page - authenticate before accessing dashboard

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  // Handle login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Sign in with Supabase auth
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) throw signInError;

      // Success! Redirect to dashboard
      router.push('/admin/dashboard');
    } catch (err: any) {
      console.error('Login error:', err);
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: '#FAF7F2' }}>
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="mb-3">
            <span className="text-[#C9A66B] text-xs uppercase tracking-[3px] font-medium">
              Staff Portal
            </span>
          </div>
          <h1 className="text-5xl font-serif mb-3" style={{ 
            fontFamily: "'Playfair Display', serif",
            color: '#111111',
            fontWeight: 600
          }}>
            Welcome Back
          </h1>
          <p className="text-gray-500" style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: '15px',
            letterSpacing: '0.5px'
          }}>
            Sign in to manage reservations
          </p>
        </div>

        {/* Info Box - How to create admin account */}
        <div className="bg-white rounded-xl p-5 mb-6" style={{
          border: '1px solid #E8E4DF',
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
        }}>
          <p className="text-sm mb-2" style={{ color: '#111111' }}>
            <strong className="font-semibold">👋 First time here?</strong>
          </p>
          <p className="text-xs leading-relaxed" style={{ color: '#666' }}>
            Admin accounts are created in your Supabase dashboard for security.
            Go to <strong>Authentication → Users → Add User</strong> in Supabase to create your admin account.
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl p-10" style={{
          boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
          border: '1px solid #E8E4DF'
        }}>
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-xs font-medium mb-2" style={{ 
                color: '#111111',
                letterSpacing: '2px',
                textTransform: 'uppercase'
              }}>
                Email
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
                  fontSize: '15px'
                }}
                onFocus={(e) => e.target.style.borderColor = '#C9A66B'}
                onBlur={(e) => e.target.style.borderColor = '#E8E4DF'}
                placeholder="your@email.com"
                required
              />
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-xs font-medium mb-2" style={{ 
                color: '#111111',
                letterSpacing: '2px',
                textTransform: 'uppercase'
              }}>
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-5 py-4 rounded-xl focus:outline-none"
                style={{
                  border: '1.5px solid #E8E4DF',
                  background: '#FEFDFB',
                  color: '#111111',
                  fontSize: '15px'
                }}
                onFocus={(e) => e.target.style.borderColor = '#C9A66B'}
                onBlur={(e) => e.target.style.borderColor = '#E8E4DF'}
                placeholder="••••••••"
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-5 rounded-xl text-sm" style={{
                background: '#FFF5F5',
                border: '1.5px solid #E8B4B4',
                color: '#111111'
              }}>
                <p className="font-medium">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 rounded-xl font-medium uppercase tracking-[2px] text-sm mt-8 disabled:cursor-not-allowed"
              style={{
                background: loading ? '#D4D4D4' : '#C9A66B',
                color: '#FFFFFF',
                boxShadow: '0 4px 15px rgba(201, 166, 107, 0.3)',
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 500
              }}
              onMouseEnter={(e) => !loading && (e.currentTarget.style.background = '#B8956A')}
              onMouseLeave={(e) => !loading && (e.currentTarget.style.background = '#C9A66B')}
            >
              {loading ? 'Signing in...' : 'Access Dashboard'}
            </button>
          </form>
        </div>

        {/* Back to Home Link */}
        <div className="text-center mt-8">
          <a 
            href="/" 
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
            ← Back to Reservations
          </a>
        </div>
      </div>
    </div>
  );
}
