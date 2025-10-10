// src/middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { Client, Account, Teams } from 'appwrite';

const ADMIN_TEAM_ID = process.env.NEXT_PUBLIC_APPWRITE_ADMIN_TEAM_ID || 'admins';
const ADMIN_EMAILS = (process.env.NEXT_PUBLIC_ADMIN_EMAILS || 'comdonate9@gmail.com').split(',').map((s) => s.trim()).filter(Boolean);

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const timestamp = new Date().toISOString();
  
  // Only apply middleware to admin dashboard routes, excluding debug/test routes
  if (pathname.startsWith('/admin/dashboard') && 
      !pathname.includes('debug') && 
      !pathname.includes('simple') && 
      !pathname.includes('fixed')) {
    
    console.log(`\n🔥🔥🔥 MIDDLEWARE PROCESSING 🔥🔥🔥`);
    console.log(`[${timestamp}] 📍 Request URL: ${request.url}`);
    console.log(`[${timestamp}] 📍 Pathname: ${pathname}`);
    console.log(`[${timestamp}] ⚠️ IMPORTANT: Appwrite uses localStorage, not cookies!`);
    console.log(`[${timestamp}] 🔄 Middleware will SKIP session check and let client handle it`);
    console.log(`[${timestamp}] ➡️ Proceeding to dashboard (client-side auth will handle validation)`);
    console.log(`=====================================\n`);
    
    // Skip middleware session check since Appwrite uses localStorage
    // Let the client-side AdminGuard/Layout handle authentication
    return NextResponse.next();
  }

  console.log(`[${timestamp}] ⏭️ Middleware skipping: ${pathname}`);
  return NextResponse.next();
}

export const config = {
  matcher: '/admin/dashboard/:path*',
}