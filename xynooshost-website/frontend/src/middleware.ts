// src/middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { Client, Account, Teams } from 'appwrite';

const ADMIN_TEAM_ID = 'admins'; // Ganti dengan ID Tim 'admins' Anda dari Appwrite

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/admin/dashboard')) {
    const sessionNames = [
      'a_session_' + process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID?.toLowerCase(),
    ];

    const session = request.cookies.get(sessionNames[0]);
    
    // 1. Cek Sesi
    if (!session) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    const client = new Client()
      .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
      .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!)
      .setSession(session.value);
    
    const account = new Account(client);
    const teams = new Teams(client);

    try {
      // 2. Validasi Sesi & Otorisasi
      await account.get(); // Validasi sesi
      const teamList = await teams.list(); // Ambil daftar tim pengguna
      
      if (!teamList.teams.some(team => team.$id === ADMIN_TEAM_ID)) {
        throw new Error('User is not an admin.');
      }
      
      // Jika semua valid, lanjutkan
      return NextResponse.next();

    } catch (error) {
      // Jika sesi tidak valid atau bukan admin, redirect ke login
      const response = NextResponse.redirect(new URL('/admin/login', request.url));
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