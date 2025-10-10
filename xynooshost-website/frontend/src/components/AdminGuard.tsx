'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { account } from '@/lib/appwrite';
import { Loader2 } from 'lucide-react';

interface AdminGuardProps {
  children: React.ReactNode;
}

export default function AdminGuard({ children }: AdminGuardProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const hasInitialized = useRef(false);
  const isCheckingRef = useRef(false);

  useEffect(() => {
    // Prevent multiple simultaneous checks
    if (hasInitialized.current || isCheckingRef.current) {
      console.log('AdminGuard: Skipping - already initialized or checking');
      return;
    }

    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] AdminGuard: Starting admin access check for:`, pathname);
    isCheckingRef.current = true;

    const checkAdminAccess = async () => {
      try {
        console.log(`[${timestamp}] AdminGuard: Getting current user...`);
        
        // Add small delay to ensure session is ready
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const user = await account.get();
        console.log(`[${timestamp}] AdminGuard: ✅ User found:`, user.email);
        
        // Check if user is admin
        const adminEmails = ['comdonate9@gmail.com'];
        const isAdmin = adminEmails.includes(user.email);
        
        if (!isAdmin) {
          console.log(`[${timestamp}] AdminGuard: ❌ User not admin, redirecting to auth`);
          setError('Access denied - Admin privileges required');
          window.location.href = '/auth'; // Force redirect
          return;
        }
        
        console.log(`[${timestamp}] AdminGuard: ✅ Admin verified, authorizing...`);
        setIsAuthorized(true);
        hasInitialized.current = true;
        console.log(`[${timestamp}] AdminGuard: Authorization complete!`);
        
      } catch (error: any) {
        console.log(`[${timestamp}] AdminGuard: ❌ Session invalid:`, error.message);
        setError('Session expired or invalid');
        console.log(`[${timestamp}] AdminGuard: Redirecting to admin login...`);
        window.location.href = '/admin/login'; // Force redirect
      } finally {
        setIsLoading(false);
        isCheckingRef.current = false;
        console.log(`[${timestamp}] AdminGuard: Check completed`);
      }
    };

    checkAdminAccess();
  }, []); // Only run once on mount

  console.log('AdminGuard: Current state - loading:', isLoading, 'authorized:', isAuthorized, 'error:', error);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Verifying admin access...</p>
          <p className="text-xs text-muted-foreground mt-2">Path: {pathname}</p>
        </div>
      </div>
    );
  }

  if (error || !isAuthorized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-500 mb-2">{error || 'Access denied'}</p>
          <p className="text-muted-foreground">Redirecting...</p>
        </div>
      </div>
    );
  }

  console.log('AdminGuard: ✅ Rendering children for authorized admin');
  return <>{children}</>;
}