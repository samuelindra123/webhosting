// src/app/admin/login-simple/page.tsx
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

const SimpleAdminLoginPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentSession, setCurrentSession] = useState<any>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const router = useRouter();

  // Check for existing session
  useEffect(() => {
    const checkExistingSession = async () => {
      try {
        const user = await getCurrentSession();
        if (user) {
          setCurrentSession(user);
          console.log('✅ Session found for:', user.email);
        }
      } catch (error) {
        console.log('ℹ️ No existing session found');
        setCurrentSession(null);
      } finally {
        setIsCheckingSession(false);
      }
    };

    checkExistingSession();
  }, []);

  const handleLogout = async () => {
    try {
      await account.deleteSession('current');
      setCurrentSession(null);
      setError(null);
      console.log('✅ Logged out successfully');
    } catch (error) {
      console.error('❌ Logout error:', error);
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
      console.log('🔐 Creating session for:', email);
      const result = await createSessionSafely(email, password);
      
      if (!result.success) {
        throw result.error;
      }
      
      // Get user info
      const user = await account.get();
      
      // Check if user is admin
      const adminEmails = ['comdonate9@gmail.com'];
      const isAdmin = adminEmails.includes(user.email);
      
      if (!isAdmin) {
        console.log('❌ Non-admin user attempted login:', user.email);
        await account.deleteSession('current');
        setError('Access denied. Admin privileges required.');
        return;
      }
      
      setCurrentSession(user);
      console.log('✅ Admin login successful for:', user.email);
      
    } catch (e) {
      const error = e as AppwriteException;
      console.error('❌ Login error:', error);
      setError(error.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDashboardAccess = () => {
    const timestamp = new Date().toISOString();
    console.log(`\n🚀🚀🚀 SIMPLE DASHBOARD ACCESS 🚀🚀🚀`);
    console.log(`[${timestamp}] User: ${currentSession.email}`);
    console.log(`[${timestamp}] ✅ Middleware bypassed for localStorage session`);
    console.log(`[${timestamp}] 🎯 Direct navigation to dashboard`);
    
    // Direct navigation - middleware will skip session check
    window.location.href = '/admin/dashboard';
    
    console.log(`[${timestamp}] ⏳ Navigation issued`);
    console.log(`=====================================\n`);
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
            <CardTitle className="text-2xl font-bold">XynoosHost - Admin (Simple)</CardTitle>
            <CardDescription>Fixed Session Management</CardDescription>
          </CardHeader>
          <CardContent>
            {isCheckingSession ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin mr-2" />
                <span>Checking session...</span>
              </div>
            ) : currentSession ? (
              <div className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-medium">✅ Session Active</p>
                  <p className="text-green-700 text-sm">{currentSession.email}</p>
                  <p className="text-green-600 text-xs">
                    Using localStorage (not cookies)
                  </p>
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    onClick={handleDashboardAccess}
                    className="flex-1"
                  >
                    Go to Dashboard
                  </Button>
                  <Button 
                    onClick={handleLogout} 
                    variant="outline"
                    size="icon"
                  >
                    <LogOut className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSignIn} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                      id="email" 
                      name="email" 
                      type="email" 
                      placeholder="comdonate9@gmail.com" 
                      required 
                      className="pl-10" 
                    />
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
              Fixed localStorage session management
            </p>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
};

export default SimpleAdminLoginPage;