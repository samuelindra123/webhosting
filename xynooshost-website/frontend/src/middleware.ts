// src/middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { Client, Account, Teams } from 'appwrite';

const ADMIN_TEAM_ID = process.env.NEXT_PUBLIC_APPWRITE_ADMIN_TEAM_ID || 'admins';
const ADMIN_EMAILS = (process.env.NEXT_PUBLIC_ADMIN_EMAILS || '').split(',').map((s) => s.trim()).filter(Boolean);

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/admin/dashboard')) {
    const sessionNames = [
      'a_session_' + process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID?.toLowerCase(),
    ];

    const session = request.cookies.get(sessionNames[0]);
    
    // 1. Cek Sesi
    if (!session) {
      return NextResponse.redirect(new URL('/auth', request.url));
    }

    const client = new Client()
      .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
      .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!)
      .setSession(session.value);
    
    const account = new Account(client);
    const teams = new Teams(client);

    try {
      // 2. Validasi Sesi & Otorisasi
      const me = await account.get(); // Validasi sesi & get user
      const teamList = await teams.list(); // Ambil daftar tim pengguna

      const inTeam = teamList.teams.some(team => team.$id === ADMIN_TEAM_ID);
      const whitelisted = ADMIN_EMAILS.length > 0 && ADMIN_EMAILS.includes((me as any).email);

      if (!inTeam && !whitelisted) {
        throw new Error('User is not an admin.');
      }
      
      // Jika semua valid, lanjutkan
      return NextResponse.next();

    } catch (error) {
      // Jika sesi tidak valid atau bukan admin, redirect ke login
      const response = NextResponse.redirect(new URL('/auth', request.url));
      // Hapus cookie yang tidak valid
      response.cookies.delete(sessionNames[0]);
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/admin/dashboard/:path*',
}