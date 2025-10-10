// src/app/admin/login/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock, Mail, Loader2, ShieldAlert, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { account } from '@/lib/appwrite';
import { createSessionSafely, getCurrentSession } from '@/lib/session-utils';
import { AppwriteException } from 'appwrite';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const AdminLoginPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentSession, setCurrentSession] = useState<any>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const router = useRouter();

  // Check for existing session on component mount
  useEffect(() => {
    const checkExistingSession = async () => {
      try {
        const user = await getCurrentSession();
        if (user) {
          setCurrentSession(user);
          console.log('Existing session found for:', user.email);
          
          // DON'T auto-redirect, just show the UI
          // Let user manually click "Go to Dashboard"
          // This prevents redirect loops
        }
      } catch (error) {
        console.log('No existing session found');
        setCurrentSession(null);
      } finally {
        setIsCheckingSession(false);
      }
    };

    checkExistingSession();
  }, []); // Remove router dependency to prevent loops

  const handleLogout = async () => {
    try {
      await account.deleteSession('current');
      setCurrentSession(null);
      setError(null);
      console.log('Logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
      // Use safe session creation
      console.log('Creating session for:', email);
      const result = await createSessionSafely(email, password);
      
      if (!result.success) {
        throw result.error;
      }
      
      // Get user info
      const user = await account.get();
      
      // Check if user is admin
      const adminEmails = ['comdonate9@gmail.com']; // Add more admin emails here
      const isAdmin = adminEmails.includes(user.email);
      
      if (!isAdmin) {
        // Not an admin, delete session and show error
        console.log('Non-admin user attempted login:', user.email);
        await account.deleteSession('current');
        setError('Access denied. Admin privileges required.');
        return;
      }
      
      // Update current session state
      setCurrentSession(user);
      
      // Redirect to dashboard
      console.log('Admin login successful for:', user.email);
      router.push('/admin/dashboard');
      
    } catch (e) {
      const error = e as AppwriteException;
      console.error('Login error:', error);
      
      // Handle specific error cases
      if (error.message?.includes('session is active')) {
        // Force logout and retry
        try {
          await account.deleteSession('current');
          setError('Previous session found. Please try logging in again.');
        } catch (logoutError) {
          setError('Please refresh the page and try again.');
        }
      } else {
        setError(error.message || 'Login failed');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-muted">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="w-full max-w-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">XynoosHost - Admin Control Panel</CardTitle>
            <CardDescription>Secure Sign-In</CardDescription>
          </CardHeader>
          <CardContent>
            {isCheckingSession ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin mr-2" />
                <span>Checking session...</span>
              </div>
            ) : currentSession ? (
              <div className="space-y-4">
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">Currently logged in as:</p>
                  <p className="font-medium">{currentSession.email}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {currentSession.name || 'No name set'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button 
                    onClick={async () => {
                      const timestamp = new Date().toISOString();
                      console.log(`=====================================`);
                      console.log(`[${timestamp}] 🚀 DASHBOARD NAVIGATION STARTED`);
                      console.log(`[${timestamp}] User: ${currentSession.email}`);
                      console.log(`[${timestamp}] Current URL: ${window.location.href}`);
                      console.log(`[${timestamp}] Current Pathname: ${window.location.pathname}`);
                      console.log(`=====================================`);
                      
                      setIsNavigating(true);
                      
                      try {
                        console.log(`[${timestamp}] 🔄 Step 1: Preparing navigation...`);
                        
                        // Verify session before navigation
                        console.log(`[${timestamp}] 🔍 Step 2: Verifying session...`);
                        const user = await account.get();
                        console.log(`[${timestamp}] ✅ Session verified for: ${user.email}`);
                        
                        // Check cookies before navigation
                        console.log(`[${timestamp}] 🍪 Step 3: Checking cookies...`);
                        const cookies = document.cookie;
                        console.log(`[${timestamp}] 🍪 All cookies:`, cookies);
                        
                        // Look for session cookie specifically
                        const sessionCookies = cookies.split(';').filter(cookie => 
                          cookie.trim().includes('session') || cookie.trim().includes('a_session')
                        );
                        console.log(`[${timestamp}] 🍪 Session cookies:`, sessionCookies);
                        
                        if (sessionCookies.length === 0) {
                          console.log(`[${timestamp}] ⚠️ NO SESSION COOKIES FOUND! This might be the problem.`);
                          console.log(`[${timestamp}] 🔄 Trying to force re-authenticate...`);
                          
                          // Force logout and show login form
                          setError('Session cookie missing. Please login again.');
                          setCurrentSession(null);
                          return;
                        }
                        
                        console.log(`[${timestamp}] �🚀 Step 4: Starting window.location.href navigation`);
                        console.log(`[${timestamp}] Target: /admin/dashboard`);
                        
                        // Force navigation
                        window.location.href = '/admin/dashboard';
                        
                        console.log(`[${timestamp}] ⏳ Navigation command issued...`);
                        
                      } catch (error) {
                        console.error(`[${timestamp}] ❌ NAVIGATION ERROR:`, error);
                        if (typeof error === 'object' && error !== null) {
                          console.error(`[${timestamp}] Error details:`, {
                            name: (error as { name?: string }).name,
                            message: (error as { message?: string }).message,
                            stack: (error as { stack?: string }).stack
                          });
                          setError('Navigation failed: ' + ((error as { message?: string }).message || 'Unknown error'));
                        } else {
                          setError('Navigation failed: Unknown error');
                        }
                      } finally {
                        // Reset navigation state after delay
                        setTimeout(() => {
                          setIsNavigating(false);
                          console.log(`[${timestamp}] � Navigation state reset`);
                        }, 3000);
                      }
                    }} 
                    className="flex-1"
                    disabled={isNavigating}
                  >
                    {isNavigating ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Navigating to Dashboard...
                      </>
                    ) : (
                      'Go to Dashboard'
                    )}
                  </Button>
                  <Button 
                    onClick={handleLogout} 
                    variant="outline"
                    size="icon"
                  >
                    <LogOut className="h-4 w-4" />
                  </Button>
                </div>
                
                {/* Session Debug Info */}
                <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm">
                  <p className="font-medium text-yellow-800 mb-2">Debug Info:</p>
                  <div className="space-y-1 text-yellow-700">
                    <p>Session ID: {currentSession.$id}</p>
                    <p>Created: {new Date(currentSession.$createdAt).toLocaleString()}</p>
                    <button 
                      onClick={() => {
                        const cookies = document.cookie;
                        console.log('All cookies:', cookies);
                        alert('Check console for cookie details');
                      }}
                      className="text-yellow-800 underline hover:no-underline"
                    >
                      Check Cookies
                    </button>
                  </div>
                </div>
                
                {/* Force Re-login Button */}
                <div className="mt-4">
                  <Button 
                    onClick={() => {
                      console.log('Force logout and re-login...');
                      handleLogout();
                    }}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    🔄 Force Re-login (If Session Issues)
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSignIn} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input id="email" name="email" type="email" placeholder="admin@xynoos.host" required className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input id="password" name="password" type="password" required className="pl-10" />
                  </div>
                </div>
                {error && (
                  <div className="flex items-center gap-2 text-sm text-destructive">
                      <ShieldAlert className="h-4 w-4" />
                      <span>{error}</span>
                  </div>
                )}
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Sign In Securely
                </Button>
              </form>
            )}
          </CardContent>
          <CardFooter>
            <p className="text-xs text-muted-foreground text-center w-full">
              Access is restricted. All activities are logged.
            </p>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
};

export default AdminLoginPage;