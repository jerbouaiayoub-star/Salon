// Middleware to protect admin routes
// This runs before every request and checks authentication for admin pages

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  // For this simple app, we'll handle auth checking in the dashboard component itself
  // This middleware can be extended for more complex auth logic
  
  return NextResponse.next();
}

// Configure which routes to run middleware on
export const config = {
  matcher: ['/admin/:path*'],
};
