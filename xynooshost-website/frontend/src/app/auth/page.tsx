// src/app/auth/page.tsx

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { account } from '@/lib/appwrite';
import { useRouter } from 'next/navigation';

const AuthPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSignIn = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    
    try {
      // Check for existing session first
      try {
        const currentUser = await account.get();
        console.log('Existing session found for:', currentUser.email);
        
        if (currentUser.email === email) {
          // Same user, just redirect
          router.replace('/admin/dashboard');
          return;
        } else {
          // Different user, logout first
          await account.deleteSession('current');
        }
      } catch (sessionError) {
        // No existing session, proceed
      }

      // Create new session
      await account.createEmailPasswordSession(email, password);
      
      // Redirect to admin dashboard; middleware will validate admin membership
      router.replace('/admin/dashboard');
    } catch (e: any) {
      const msg = e?.message || 'Failed to sign in';
      
      // Handle session conflict specifically
      if (msg.includes('session is active')) {
        try {
          await account.deleteSession('current');
          setError('Previous session found. Please try logging in again.');
        } catch (logoutError) {
          setError('Please refresh the page and try again.');
        }
      } else {
        setError(msg);
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full lg:grid lg:grid-cols-5">
      {/* Panel Kiri (Branding) */}
      <div className="hidden bg-gray-900 lg:col-span-2 lg:flex flex-col items-center justify-center p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-xynoos-glow opacity-60 animate-gradient-xy"></div>
        <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom mask-image-gradient-to-b from-transparent to-black opacity-30"></div>

        <div className="z-10 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold font-poppins"
          >
            Deploy. Scale. Manage.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-lg font-inter text-gray-300 max-w-md mx-auto"
          >
            Welcome to the future of cloud infrastructure. Access your clusters and deploy your next big idea in minutes.
          </motion.p>
        </div>
      </div>

      {/* Panel Kanan (Formulir) */}
      <div className="lg:col-span-3 flex items-center justify-center p-6 sm:p-12">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto w-full max-w-sm"
        >
          <Card className="bg-card/80 backdrop-blur-lg border-border/50 shadow-2xl shadow-primary/5">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold">Admin & User Login</CardTitle>
              <CardDescription>Enter your credentials to access the dashboard.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSignIn} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email-signin">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input id="email-signin" type="email" placeholder="admin@xynoos.host" required value={email} onChange={(e) => setEmail(e.target.value)} className="pl-10 focus-visible:ring-primary/50" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <Label htmlFor="password-signin">Password</Label>
                    <a href="#" className="ml-auto inline-block text-sm underline">Forgot Password?</a>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input id="password-signin" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="pl-10 focus-visible:ring-primary/50" />
                  </div>
                </div>
                {error && (
                  <p className="text-sm text-destructive">{error}</p>
                )}
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Sign In
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default AuthPage;