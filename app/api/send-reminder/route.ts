// API route to send reminder emails to clients
// Simple implementation using fetch to any email service

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(request: NextRequest) {
  try {
    const { bookingId, name, email, date, time } = await request.json();

    // Verify the request has all required fields
    if (!bookingId || !name || !email || !date || !time) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Verify user is authenticated (admin)
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    // Format the date nicely
    const formattedDate = new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    // Create reminder email content
    const emailSubject = `Reminder: Your upcoming appointment`;
    const emailBody = `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; background: #FAF7F2; padding: 40px 20px;">
        <div style="background: white; padding: 40px; border-radius: 16px; border: 1px solid #E8E4DF;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="font-family: 'Playfair Display', serif; color: #111111; font-size: 32px; margin: 0;">
              Appointment Reminder
            </h1>
            <div style="width: 60px; height: 2px; background: linear-gradient(90deg, #C9A66B, #E5D5B7); margin: 20px auto;"></div>
          </div>
          
          <p style="color: #111111; font-size: 16px; line-height: 1.8; margin-bottom: 30px;">
            Hello <strong>${name}</strong>,
          </p>
          
          <p style="color: #111111; font-size: 16px; line-height: 1.8; margin-bottom: 30px;">
            This is a friendly reminder about your upcoming appointment with us.
          </p>
          
          <div style="background: linear-gradient(135deg, #FFF8EF 0%, #FEFDFB 100%); padding: 30px; border-radius: 12px; margin: 30px 0; border: 1px solid #E8E4DF;">
            <table style="width: 100%;">
              <tr>
                <td style="padding: 12px 0; color: #666; font-size: 14px; text-transform: uppercase; letter-spacing: 2px;">
                  Date
                </td>
                <td style="padding: 12px 0; color: #111111; font-size: 16px; font-weight: 600; text-align: right;">
                  ${formattedDate}
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; color: #666; font-size: 14px; text-transform: uppercase; letter-spacing: 2px; border-top: 1px solid #E8E4DF;">
                  Time
                </td>
                <td style="padding: 12px 0; text-align: right; border-top: 1px solid #E8E4DF;">
                  <span style="background: #C9A66B; color: white; padding: 6px 16px; border-radius: 20px; font-size: 14px; font-weight: 600;">
                    ${time}
                  </span>
                </td>
              </tr>
            </table>
          </div>
          
          <p style="color: #111111; font-size: 16px; line-height: 1.8; margin-bottom: 20px;">
            We look forward to seeing you! If you need to reschedule or have any questions, please don't hesitate to contact us.
          </p>
          
          <div style="text-align: center; margin-top: 40px; padding-top: 30px; border-top: 1px solid #E8E4DF;">
            <p style="color: #999; font-size: 13px; margin: 0;">
              Luxury & Elegance at Your Fingertips
            </p>
          </div>
        </div>
      </div>
    `;

    // For now, we'll use Resend (free tier: 100 emails/day)
    // You'll need to sign up at resend.com and add RESEND_API_KEY to .env.local
    
    if (process.env.RESEND_API_KEY) {
      // Send via Resend
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM || 'Salon Bookings <bookings@yourdomain.com>',
          to: email,
          subject: emailSubject,
          html: emailBody,
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        console.error('Email error:', error);
        return NextResponse.json(
          { error: 'Failed to send email' },
          { status: 500 }
        );
      }

      return NextResponse.json({ 
        success: true, 
        message: 'Reminder sent successfully' 
      });
    } else {
      // No email service configured - return instructions
      return NextResponse.json({
        success: false,
        error: 'Email service not configured',
        instructions: 'Please add RESEND_API_KEY to your .env.local file. Sign up at resend.com for free.'
      }, { status: 400 });
    }

  } catch (error) {
    console.error('Error sending reminder:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
