// src/app/admin/dashboard/layout.tsx
'use client';

import { useEffect, useState } from 'react';
import { account } from '@/lib/appwrite';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import {
  LayoutDashboard,
  Users,
  BarChart,
  Settings,
  LogOut,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const timestamp = new Date().toISOString();
    console.log(`\n🏠🏠🏠 DASHBOARD LAYOUT MOUNTED 🏠🏠🏠`);
    console.log(`[${timestamp}] 📍 Current URL: ${window.location.href}`);
    console.log(`[${timestamp}] 📍 Current pathname: ${window.location.pathname}`);
    console.log(`[${timestamp}] 🔐 Starting admin authentication check...`);
    
    const verifyAccess = async () => {
      try {
        console.log(`[${timestamp}] 🔍 Step 1: Getting current user from Appwrite...`);
        const currentUser = await account.get();
        
        console.log(`[${timestamp}] ✅ Step 2: User session found!`);
        console.log(`[${timestamp}] 👤 User ID: ${currentUser.$id}`);
        console.log(`[${timestamp}] 📧 Email: ${currentUser.email}`);
        console.log(`[${timestamp}] 👤 Name: ${currentUser.name || 'none'}`);
        console.log(`[${timestamp}] 📅 Created: ${currentUser.$createdAt}`);
        
        // Check if admin
        const adminEmails = ['comdonate9@gmail.com'];
        const isAdmin = adminEmails.includes(currentUser.email);
        
        console.log(`[${timestamp}] 👑 Step 3: Admin check...`);
        console.log(`[${timestamp}] 👑 Admin emails: [${adminEmails.join(', ')}]`);
        console.log(`[${timestamp}] 👑 User email: ${currentUser.email}`);
        console.log(`[${timestamp}] 👑 Is admin: ${isAdmin}`);
        
        if (!isAdmin) {
          console.log(`[${timestamp}] ❌ ACCESS DENIED - Not admin user`);
          setError('Access denied - Admin privileges required');
          console.log(`[${timestamp}] 🔄 Redirecting to /auth in 2 seconds...`);
          setTimeout(() => {
            window.location.href = '/auth';
          }, 2000);
          return;
        }
        
        console.log(`[${timestamp}] 🎉 ACCESS GRANTED - Admin verified!`);
        console.log(`[${timestamp}] ✅ Setting user state...`);
        setUser(currentUser);
        console.log(`[${timestamp}] ✅ Dashboard ready to render!`);
        
      } catch (error: any) {
        console.log(`[${timestamp}] 💥 AUTHENTICATION ERROR!`);
        console.log(`[${timestamp}] 💥 Error type: ${error.constructor.name}`);
        console.log(`[${timestamp}] 💥 Error message: ${error.message}`);
        console.log(`[${timestamp}] 💥 Error code: ${error.code || 'none'}`);
        console.log(`[${timestamp}] 💥 Full error:`, error);
        
        setError('Session expired or invalid');
        console.log(`[${timestamp}] 🔄 Redirecting to /admin/login in 2 seconds...`);
        setTimeout(() => {
          window.location.href = '/admin/login';
        }, 2000);
      } finally {
        setLoading(false);
        console.log(`[${timestamp}] 🏁 Dashboard layout authentication check complete`);
        console.log(`=====================================\n`);
      }
    };

    verifyAccess();
  }, [router]);

  const handleLogout = async () => {
    try {
      await account.deleteSession('current');
      window.location.href = '/admin/login';
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Authenticating admin access...</p>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error || 'Access denied'}</p>
          <p className="text-muted-foreground">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-60 flex-col border-r bg-background sm:flex">
        <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
          <Link
            href="#"
            className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
          >
            XH
            <span className="sr-only">XynoosHost Admin</span>
          </Link>
          <Link
            href="/admin/dashboard"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Link>
          <Link
            href="/admin/dashboard/users"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
          >
            <Users className="h-4 w-4" />
            User Management
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
          >
            <BarChart className="h-4 w-4" />
            Cluster Analytics
          </Link>
          <Link
            href="#"
            className="mt-auto flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
          >
            <Settings className="h-4 w-4" />
            System Settings
          </Link>
        </nav>
      </aside>
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-60">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <div className="ml-auto flex items-center gap-4">
             <div className="flex items-center gap-2">
                <p className="text-sm font-medium">{user.email}</p>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" /> Logout
                </Button>
             </div>
          </div>
        </header>
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;